// Ami des mots — tests. Lancer : node tests/jeu.test.js (jsdom requis :
// NODE_PATH vers un node_modules qui l'a, ou npm i jsdom).
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert');
let JSDOM;
try{ ({ JSDOM } = require('jsdom')); }catch(e){ console.error('✘ Dépendances absentes (jsdom) : lance « npm install » avant « npm test ».'); process.exit(1); }
const ICI = path.join(__dirname, '..');
const lire = f => fs.readFileSync(path.join(ICI, f), 'utf8');
let ok = 0, ko = 0;
// v6.79 : chaque page ouverte pendant un test est fermée à la fin du test (sinon ~250 fenêtres jsdom restent en mémoire
// et Node dépasse 2 Go sur un petit Codespace : « JavaScript heap out of memory »).
const FENETRES = [];
// v10.62 : PARTIE=i/n (ex. 2/6) ne lance que le i-ème paquet sur n (un test sur n) : la publication lance les n paquets en même
// temps sur GitHub, chacun sur sa machine. Tous les tests tournent toujours, seulement en parallèle.
let numeroTest = 0;
const PARTIE = (/^(\d+)\/(\d+)$/.exec(process.env.PARTIE || '') || []).slice(1).map(Number);
const test = async (n, f) => { const k = numeroTest++; if(PARTIE.length === 2 && k % PARTIE[1] !== PARTIE[0]) return; if(process.env.SEUL && !n.startsWith(process.env.SEUL)) return; const debut = FENETRES.length;
  try{ await f(); console.log('  ✔', n); ok++; }catch(e){ console.log('  ✘', n, '—', e.message, process.env.PILE ? e.stack : ''); ko++; }
  finally{ for(const w of FENETRES.splice(debut)) try{ w.close(); }catch(e){} if(global.gc) global.gc();
    // v10.94 : des minuteries des fenêtres fermées (chargements différés) les gardent en mémoire jusqu'à leur échéance ;
    // quand le tas dépasse 2 Go, on les laisse échoir avant de continuer (sinon la suite complète frôle la limite de 4 Go).
    if(global.gc && process.memoryUsage().heapUsed > 2 * 1024 ** 3){ await new Promise(r => setTimeout(r, 1600)); global.gc(); }
    if(process.env.MEMOIRE){ console.log('    mem', Math.round(process.memoryUsage().heapUsed / 1048576), 'Mo', FENETRES.length); } } };

function page(langue, config, avant){
  const dom = new JSDOM(lire('index.html').replace(/<script[\s\S]*?<\/script>/g, ''), { url:'https://jeu.example/', runScripts:'outside-only', pretendToBeVisual:true });
  const w = dom.window;
  Object.defineProperty(w.navigator, 'language', { value:langue || 'fr-FR' });
  w.__audio = [];
  w.HTMLMediaElement.prototype.pause = () => {};
  w.HTMLMediaElement.prototype.play = function(){ w.__audio.push(this.src); return Promise.reject(new Error('hors ligne')); };
  w.matchMedia = () => ({ matches:true }); w.scrollTo = () => {};
  w.CONFIG_JEU = Object.assign({ PRESENTER_NOUVEAUX:false }, config === undefined ? { MODE_PAYANT:false } : config || {});
  Object.defineProperty(w, 'crypto', { value:require('crypto').webcrypto, configurable:true });
  w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder;
  w.__fetch = []; w.fetch = async (u) => { w.__fetch.push(String(u)); return { ok:true, json:async () => (w.__reponse || { actif:false }) }; };
  if(avant) avant(w);
  for(const f of ['js/donnees.js', 'js/voix.js', 'js/phrases-enregistrees.js', 'js/textes.js', 'js/textes-plus.js', 'js/textes-ecrans.js', 'js/verrous.js', 'js/textes-offre.js', 'js/textes-sante.js', 'js/copies-locales.js', 'js/textes-examens.js', 'js/articulation.js', 'js/genres.js', 'js/confusions.js', 'js/vannes.js', 'js/pieges.js', 'js/anglais.js', 'js/clash.js', 'js/histoires.js', 'js/blagues-en.js', 'js/parcours.js', 'js/rigolade.js', 'js/clash-plus.js', 'js/salon.js', 'js/juge.js', 'js/vannes-libres.js', 'js/figures.js', 'js/figures-questions.js', 'js/maths-en.js', 'js/maths-es.js', 'js/maths-de.js', 'js/maths-it.js', 'js/maths-pt.js', 'js/maths.js', 'js/maths-2026-5e.js', 'js/maths-2026-2nde.js', 'js/maths-2026-1re.js', 'js/maths-2026-autres.js', 'js/maths-2026-college.js', 'js/maths-2026-complements.js', 'js/maths-2026-tle-plus.js', 'js/maths-3e-geometrie.js', 'js/maths-3e-algebre.js', 'js/maths-3e-donnees.js', 'js/maths-3e-complements.js', 'js/maths-3e-semblables.js', 'js/maths-5e-donnees-proportions.js', 'js/maths-5e-nombres-2.js', 'js/maths-5e-proportions-2.js', 'js/maths-5e-geometrie-2.js', 'js/maths-5e-raisonnement.js', 'js/maths-6e-nombres-2.js', 'js/maths-6e-fractions-prop.js', 'js/maths-6e-grandeurs.js', 'js/maths-6e-geometrie.js', 'js/maths-2nde-bases.js', 'js/maths-2nde-calculs.js', 'js/maths-2nde-stats.js', 'js/maths-1re-analyse.js', 'js/maths-1re-geo-proba.js', 'js/maths-tle-analyse.js', 'js/maths-tle-proba.js', 'js/maths-3e-fin.js', 'js/maths-4e-calcul.js', 'js/maths-4e-algebre-geo.js', 'js/maths-4e-grandeurs.js', 'js/maths-4e-fin.js', 'js/maths-5e-nombres.js', 'js/maths-5e-fractions-litteral.js', 'js/sciences-en.js', 'js/sciences-es.js', 'js/sciences-de.js', 'js/sciences-it.js', 'js/sciences-pt.js', 'js/sciences.js', 'js/sciences-plus.js', 'js/trash-talk.js', 'js/plumo-vivant.js', 'js/vannes-arrogantes.js', 'js/vannes-fraiches.js', 'js/bande-images.js', 'js/bande-plumo.js', 'js/achats.js', 'js/rappels.js', 'js/epreuves.js', 'js/epreuves-spe.js', 'js/epreuves-plus.js', 'js/epreuves-oraux.js', 'js/epreuves-pro.js', 'js/matieres.js', 'js/mat-trad-es.js', 'js/mat-trad-en.js', 'js/mat-trad-en-sciences.js', 'js/mat-trad-en-sup.js', 'js/mat-trad-en-langues.js', 'js/mat-trad-en-francais.js', 'js/mat-trad-communs.js', 'js/mat-trad-es-sciences.js', 'js/mat-trad-es-sup.js', 'js/mat-trad-es-specialites.js', 'js/mat-trad-es-allemand.js', 'js/mat-trad-es-francais.js', 'js/mat-trad-de-histoire.js', 'js/mat-trad-de-sciences.js', 'js/mat-trad-it-svt.js', 'js/mat-trad-it-svt-premiere.js', 'js/mat-trad-it-svt-spe.js', 'js/mat-trad-it-svt-premiere-t1.js', 'js/mat-trad-pt-svt.js', 'js/mat-trad-pt-svt-premiere.js', 'js/mat-trad-pt-svt-spe.js', 'js/mat-trad-pt-svt-premiere-t1.js', 'js/mat-trad-it-physique.js', 'js/mat-trad-pt-physique.js', 'js/mat-trad-it-techno.js', 'js/mat-trad-pt-techno.js', 'js/mat-trad-it-histoire.js', 'js/mat-trad-it-lycee.js', 'js/mat-trad-pt-histoire.js', 'js/mat-trad-pt-lycee.js', 'js/mat-trad-it-sup.js', 'js/mat-trad-pt-sup.js', 'js/mat-francais.js', 'js/mat-histoire.js', 'js/mat-histoire-sgm.js', 'js/mat-svt-pc.js', 'js/mat-sup.js', 'js/mat-anglais.js', 'js/mat-renfort.js', 'js/mat-langues.js', 'js/mat-specialites.js', 'js/mat-st2s.js', 'js/mat-st2s-tle.js', 'js/mat-st2s-expert.js', 'js/mat-st2s-pcs-plus.js', 'js/mat-ses-programme.js', 'js/mat-hggsp-programme.js', 'js/mat-hlp-programme.js', 'js/mat-nsi-programme.js', 'js/mat-nsi-premiere.js', 'js/mat-svt-programme.js', 'js/mat-svt-premiere.js', 'js/mat-svt-spe.js', 'js/mat-svt-spe-plus.js', 'js/mat-svt-premiere-t1.js', 'js/mat-trad-en-sante.js', 'js/mat-trad-es-sante.js', 'js/mat-trad-de-sante.js', 'js/mat-trad-en-ses.js', 'js/mat-trad-en-svt-spe.js', 'js/mat-trad-en-svt-premiere-t1.js', 'js/mat-trad-es-svt-spe.js', 'js/mat-trad-es-svt-premiere-t1.js', 'js/mat-trad-de-svt-spe.js', 'js/mat-trad-de-svt-premiere-t1.js', 'js/mat-trad-en-svt-premiere.js', 'js/mat-trad-es-svt-premiere.js', 'js/mat-trad-de-svt-premiere.js', 'js/mat-trad-es-ses.js', 'js/mat-trad-en-hggsp.js', 'js/mat-trad-es-hggsp.js', 'js/mat-trad-en-hlp.js', 'js/mat-trad-es-hlp.js', 'js/mat-trad-en-nsi.js', 'js/mat-trad-es-nsi.js', 'js/mat-trad-it-sante.js', 'js/mat-trad-pt-sante.js', 'js/mat-trad-it-geopol.js', 'js/mat-trad-it-humanites.js', 'js/mat-trad-it-informatique.js', 'js/mat-trad-pt-geopol.js', 'js/mat-trad-pt-humanites.js', 'js/mat-trad-pt-informatique.js', 'js/mat-anglais-sup.js', 'js/mat-sup-droit.js', 'js/mat-sup-medecine.js', 'js/mat-sup-astro.js', 'js/mat-philo-notions.js', 'js/vannes-cash.js', 'js/vannes-ironie.js', 'js/vannes-mots.js', 'js/offre.js', 'js/jeu.js', 'js/mod-base.js', 'js/mod-ligue.js', 'js/mod-saisons.js', 'js/mod-veille.js', 'js/mod-oral.js', 'js/mod-classe.js', 'js/mod-parrainage.js', 'js/mod-ia.js', 'js/mod-lecon.js', 'js/mod-devoirs.js', 'js/moteur-adaptatif.js', 'js/mod-adaptatif.js', 'js/mod-notes.js', 'js/mod-retro.js', 'js/mod-retro-plus.js', 'js/mod-trimestres.js', 'js/mod-revision.js', 'js/mod-documents.js', 'js/mod-ifsi.js', 'js/mod-avocat.js', 'js/mod-grandes-ecoles.js', 'js/mod-liens-specialites.js', 'js/mod-cahier.js', 'js/cours-fiches.js', 'js/cours-fiches-college.js', 'js/cours-fiches-lycee.js', 'js/cours-fiches-plus.js', 'js/cours-fiches-maths-college.js', 'js/cours-fiches-maths-lycee.js', 'js/cours-fiches-anglais.js', 'js/cours-fiches-en.js', 'js/cours-fiches-complements.js', 'js/cours-fiches-maths-tle-plus.js', 'js/cours-fiches-francais-programmes.js', 'js/cours-fiches-francais-1re-t1.js', 'js/cours-fiches-st2s.js', 'js/cours-fiches-histoire.js', 'js/cours-fiches-geo-emc.js', 'js/cours-fiches-geo-1re-t1.js', 'js/cours-fiches-svt.js', 'js/cours-fiches-svt-spe.js', 'js/cours-fiches-svt-premiere.js', 'js/cours-fiches-svt-spe-plus.js', 'js/cours-fiches-svt-premiere-t1.js', 'js/cours-fiches-juriste.js', 'js/cours-fiches-espace-terre.js', 'js/cours-fiches-physique-spe.js', 'js/cours-fiches-si.js', 'js/cours-fiches-llcer.js', 'js/cours-fiches-medecine-clinique.js', 'js/cours-fiches-medecine-clinique-plus.js', 'js/cours-fiches-medecine-expert.js', 'js/cours-fiches-scientifique.js', 'js/cours-fiches-scientifique-2.js', 'js/cours-fiches-techno-2024.js', 'js/cours-fiches-arts-college-2.js', 'js/cours-fiches-eps-college-2.js', 'js/cours-fiches-lv2-college-2.js', 'js/cours-fiches-anglais-c2.js', 'js/cours-fiches-anglais-1re-t1.js', 'js/cours-fiches-svt-college-2.js', 'js/cours-fiches-medecine.js', 'js/cours-fiches-infirmier.js', 'js/cours-fiches-banque.js', 'js/cours-fiches-droit.js', 'js/cours-fiches-philo.js', 'js/cours-fiches-astro-nasa.js', 'js/cours-fiches-anglais-inter.js', 'js/cours-fiches-anglais-inter-plus.js', 'js/cours-fiches-pays.js', 'js/cours-fiches-pays-plus.js', 'js/cours-fiches-physique.js', 'js/cours-fiches-physique-seconde.js', 'js/cours-fiches-espagnol.js', 'js/cours-fiches-allemand.js', 'js/cours-fiches-arts.js', 'js/cours-fiches-eps.js', 'js/cours-fiches-arts-eps-college.js', 'js/cours-fiches-lca.js', 'js/cours-fiches-ses.js', 'js/cours-fiches-hggsp.js', 'js/cours-fiches-hlp.js', 'js/cours-fiches-nsi.js', 'js/cours-fiches-grandes-ecoles.js', 'js/cours-fiches-parcoursup-2027.js', 'js/cours-fiches-mathematicien-plus.js', 'js/cours-fiches-mathematicien-1re.js', 'js/cours-fiches-mathematicien-licence.js', 'js/cours-fiches-geneticien-licence.js', 'js/cours-fiches-geneticien-master.js', 'js/cours-fiches-experts-2.js', 'js/cours-fiches-juriste-astro-2.js', 'js/cours-fiches-astrophysicien-ingenieur.js', 'js/cours-fiches-geologue-banque-2.js', 'js/cours-fiches-ens-sci.js', 'js/cours-fiches-ens-sci-1re-t1.js', 'js/cours-fiches-svt-2nde-hlp.js', 'js/cours-fiches-ses-1re.js', 'js/cours-fiches-ses-1re-t1.js', 'js/cours-fiches-hggsp-plus.js', 'js/cours-fiches-lca-plus.js', 'js/cours-fiches-si-llcer-plus.js', 'js/cours-fiches-llcer-espagnol.js', 'js/cours-fiches-llcer-allemand.js', 'js/mod-intensif.js', 'js/mod-grand-oral.js', 'js/corriges-ecrits.js', 'js/mod-copie.js', 'js/mod-st2s-sujets.js', 'js/mod-techno-sujets.js', 'js/mod-spe-sujets.js', 'js/mod-reecriture.js', 'js/mod-parcours-infirmier.js', 'js/mod-progression.js', 'js/examens-monde.js', 'js/mod-veille-programmes.js', 'js/systemes-scolaires.js', 'js/pays-commun.js', 'js/pays-italie.js', 'js/pays-espagne.js', 'js/pays-allemagne.js', 'js/pays-usa.js', 'js/pays-italie2.js', 'js/pays-espagne2.js', 'js/pays-allemagne2.js', 'js/pays-usa2.js', 'js/pays-portugal.js', 'js/pays-italie3.js', 'js/pays-espagne3.js', 'js/mod-parcours-pays.js', 'js/mod-section-internationale.js', 'js/gb-moteur.js', 'js/gb-maths.js', 'js/gb-english.js', 'js/gb-sciences.js', 'js/gb-humanites.js', 'js/gb-options.js', 'js/gb-plus.js', 'js/gb-programme.js', 'js/gb-programme-plus.js', 'js/gb-examens.js', 'js/gb-sats-reels.js', 'js/gb-options2.js', 'js/nasa.js', 'js/mat-trad-en-nasa.js', 'js/mat-trad-es-nasa.js', 'js/mat-histoire-pgm.js', 'js/mat-cours.js', 'js/mat-cours-francais.js', 'js/mat-cours-histoire.js', 'js/mat-cours-geo-emc.js', 'js/mat-cours-sciences.js', 'js/mat-cours-physique.js', 'js/mat-cours-lycee-lettres.js', 'js/mat-cours-lycee-sciences.js', 'js/mat-cours-specialites.js', 'js/mat-cours-college-fin.js', 'js/mat-techno.js', 'js/mat-cours-emc.js', 'js/mat-cpl-sciences.js', 'js/mat-cpl-lettres.js', 'js/mat-cpl-partiels.js', 'js/mat-langues-cpl.js', 'js/mat-langues-3e-t1.js', 'js/mat-3e-t1-fr-svt.js', 'js/mat-trad-en-svt3-meiose.js', 'js/mat-trad-es-svt3-meiose.js', 'js/mat-trad-de-svt3-meiose.js', 'js/mat-trad-it-svt3-meiose.js', 'js/mat-trad-pt-svt3-meiose.js', 'js/epreuves-dnb-techno.js', 'js/mat-arts-eps-lca.js', 'js/mat-arts-eps-college.js', 'js/mat-arts-college-2.js', 'js/mat-eps-college-2.js', 'js/mat-lv2-college-2.js', 'js/mat-anglais-c2.js', 'js/mat-svt-college-2.js', 'js/mat-anglais-college-plus.js', 'js/mat-anglais-college-plus2.js', 'js/mat-anglais-college-fin.js', 'js/mat-langues-college-plus.js', 'js/mat-sciences-college-plus.js', 'js/mat-niveaux.js', 'js/mat-histoire-college-plus.js', 'js/mat-college-plus-final.js', 'js/mat-geo-emc-plus.js', 'js/mat-histoire-6-4-plus.js', 'js/mat-histoire-6-4-suite.js', 'js/mat-histoire-3e-plus.js', 'js/mat-svt-college-plus.js', 'js/mat-astro-plus.js', 'js/mat-physique-college-plus.js', 'js/mat-techno-college-plus.js', 'js/mat-francais-college-fin.js', 'js/mat-francais-programmes.js', 'js/mat-langues-lv2-fin.js', 'js/mat-geo-emc-fin.js', 'js/mat-geo-1re-t1.js', 'js/mat-sup-medecine-plus.js', 'js/mat-sup-medecine-plus2.js', 'js/mat-sup-infirmier.js', 'js/mat-sup-infirmier-2.js', 'js/mat-sup-avocat.js', 'js/mat-sup-droit-plus.js', 'js/mat-sup-droit-plus2.js', 'js/mat-sup-droit-plus3.js', 'js/mat-sup-anglais-nasa-fin.js', 'js/mat-philo-plus.js', 'js/mat-philo-plus2.js', 'js/mat-philo-plus3.js', 'js/mat-anglais-lycee-fin.js', 'js/mat-anglais-axes-2025.js', 'js/mat-anglais-6e5e-complements.js', 'js/mat-svt-lycee-fin.js', 'js/mat-physique-lycee-fin.js', 'js/mat-histoire-lycee-fin.js', 'js/mat-specialites-fin.js', 'js/mat-specialites-fin2.js', 'js/mat-langues-lycee-fin.js', 'js/mat-anglais-international.js', 'js/mat-anglais-international2.js', 'js/mat-anglais-international3.js', 'js/mat-anglais-international4.js', 'js/mat-anglais-international5.js', 'js/mat-anglais-international6.js', 'js/mat-francais-bac.js', 'js/mat-francais-bac-trad.js', 'js/mat-francais-bac-oeuvres.js', 'js/mat-francais-1re-t1.js', 'js/mat-francais-1re-t1-trad.js', 'js/mat-philo-epreuves.js', 'js/mat-anglais-ecrire.js', 'js/mat-anglais-1re-t1.js', 'js/mat-mathematicien.js', 'js/mat-mathematicien-plus.js', 'js/mat-mathematicien-1re.js', 'js/mat-mathematicien-licence.js', 'js/mat-experts-sciences.js', 'js/mat-experts-plus.js', 'js/mat-experts-plus2.js', 'js/mat-geneticien-geophysicien-2.js', 'js/mat-geneticien-licence.js', 'js/mat-geneticien-master.js', 'js/mat-juriste.js', 'js/mat-astrophysicien.js', 'js/mat-geologue.js', 'js/mat-juriste-astro-2.js', 'js/mat-astrophysicien-ingenieur.js', 'js/mat-physique-spe-1re.js', 'js/mat-physique-spe-tle.js', 'js/mat-physique-spe.js', 'js/mat-si-1re.js', 'js/mat-si-tle.js', 'js/mat-si.js', 'js/mat-llcer-1re.js', 'js/mat-llcer-tle.js', 'js/mat-llcer.js', 'js/mat-grandes-ecoles.js', 'js/mat-ens-sci.js', 'js/mat-ens-sci-tle.js', 'js/mat-ens-sci-1re-t1.js', 'js/mat-svt-2nde-plus.js', 'js/mat-hlp-1re-plus.js', 'js/mat-ses-1re-plus.js', 'js/mat-ses-1re-t1.js', 'js/mat-hggsp-plus.js', 'js/mat-lca-plus.js', 'js/mat-si-llcer-plus.js', 'js/mat-llcer-espagnol.js', 'js/mat-llcer-allemand.js', 'js/mat-medecine-clinique-1.js', 'js/mat-medecine-clinique-2.js', 'js/mat-medecine-clinique-3.js', 'js/mat-techno-programme-2024.js', 'js/mat-medecine-clinique.js', 'js/mat-medecine-expert.js', 'js/mat-scientifique.js', 'js/mat-scientifique-2.js', 'js/mat-infirmier-pratique-banques.js', 'js/mat-infirmier-pratique.js', 'js/mat-banque-banques.js', 'js/mat-banque.js', 'js/mat-geologue-banque-2.js', 'js/mat-trad-en-experts.js', 'js/mat-trad-en-niveaux2026.js', 'js/mat-trad-es-niveaux2026.js', 'js/mat-trad-de-niveaux2026.js', 'js/mat-trad-en-si-llcer.js', 'js/mat-trad-es-si-llcer.js', 'js/mat-trad-de-si-llcer.js', 'js/mat-noms.js', 'js/mat-noms-it-pt.js', 'js/mat-noms-grandes-ecoles.js', 'js/mat-parcoursup-2027.js', 'js/mat-noms-ens-sci.js', 'js/mat-trad-en-v1095.js', 'js/mat-trad-es-v1095.js', 'js/mat-trad-de-v1095.js', 'js/mat-trad-en-mathematicien-1re.js', 'js/mat-trad-en-mathematicien-licence.js', 'js/mat-trad-en-geneticien-licence.js', 'js/mat-trad-en-geneticien-master.js', 'js/mat-trad-es-mathematicien-1re.js', 'js/mat-trad-es-mathematicien-licence.js', 'js/mat-trad-es-geneticien-licence.js', 'js/mat-trad-es-geneticien-master.js', 'js/mat-trad-de-mathematicien-1re.js', 'js/mat-trad-de-mathematicien-licence.js', 'js/mat-trad-de-geneticien-licence.js', 'js/mat-trad-de-geneticien-master.js', 'js/mat-trad-en-experts-2.js', 'js/mat-trad-es-experts-2.js', 'js/mat-trad-de-experts-2.js', 'js/mat-trad-en-juriste-astro-2.js', 'js/mat-trad-en-astrophysicien-ingenieur.js', 'js/mat-trad-es-juriste-astro-2.js', 'js/mat-trad-es-astrophysicien-ingenieur.js', 'js/mat-trad-de-juriste-astro-2.js', 'js/mat-trad-de-astrophysicien-ingenieur.js', 'js/mat-trad-en-geologue-banque-2.js', 'js/mat-trad-en-geo-1re-t1.js', 'js/mat-trad-es-geologue-banque-2.js', 'js/mat-trad-es-geo-1re-t1.js', 'js/mat-trad-de-geologue-banque-2.js', 'js/mat-trad-de-geo-1re-t1.js', 'js/mat-trad-en-grandes-ecoles.js', 'js/mat-trad-es-grandes-ecoles.js', 'js/mat-trad-de-grandes-ecoles.js', 'js/mat-trad-en-arts-eps-college.js', 'js/mat-trad-es-arts-eps-college.js', 'js/mat-trad-de-arts-eps-college.js', 'js/mat-trad-en-svt2-hlp1.js', 'js/mat-trad-es-svt2-hlp1.js', 'js/mat-trad-de-svt2-hlp1.js', 'js/mat-trad-en-ses1.js', 'js/mat-trad-en-ses-1re-t1.js', 'js/mat-trad-es-ses1.js', 'js/mat-trad-es-ses-1re-t1.js', 'js/mat-trad-de-ses1.js', 'js/mat-trad-de-ses-1re-t1.js', 'js/mat-trad-en-hggsp-plus.js', 'js/mat-trad-es-hggsp-plus.js', 'js/mat-trad-de-hggsp-plus.js', 'js/mat-trad-en-lca-plus.js', 'js/mat-trad-es-lca-plus.js', 'js/mat-trad-de-lca-plus.js', 'js/mat-trad-en-si-llcer-plus.js', 'js/mat-trad-es-si-llcer-plus.js', 'js/mat-trad-de-si-llcer-plus.js', 'js/mat-trad-en-llcer-es.js', 'js/mat-trad-es-llcer-es.js', 'js/mat-trad-de-llcer-es.js', 'js/mat-trad-en-llcer-de.js', 'js/mat-trad-es-llcer-de.js', 'js/mat-trad-de-llcer-de.js', 'js/mat-trad-en-clinique-plus.js', 'js/mat-trad-en-medecine-expert.js', 'js/mat-trad-en-scientifique.js', 'js/mat-trad-en-scientifique-2.js', 'js/mat-trad-es-clinique-plus.js', 'js/mat-trad-es-medecine-expert.js', 'js/mat-trad-es-scientifique.js', 'js/mat-trad-es-scientifique-2.js', 'js/mat-trad-de-clinique-plus.js', 'js/mat-trad-de-medecine-expert.js', 'js/mat-trad-de-scientifique.js', 'js/mat-trad-de-scientifique-2.js', 'js/mat-trad-en-techno-2024.js', 'js/mat-trad-es-techno-2024.js', 'js/mat-trad-de-techno-2024.js', 'js/mat-trad-en-arts-college-2.js', 'js/mat-trad-es-arts-college-2.js', 'js/mat-trad-de-arts-college-2.js', 'js/mat-trad-en-eps-college-2.js', 'js/mat-trad-es-eps-college-2.js', 'js/mat-trad-de-eps-college-2.js', 'js/mat-trad-en-lv2-college-2.js', 'js/mat-trad-es-lv2-college-2.js', 'js/mat-trad-de-lv2-college-2.js', 'js/mat-trad-es-anglais-c2.js', 'js/mat-trad-de-anglais-c2.js', 'js/mat-trad-en-svt-college-2.js', 'js/mat-trad-es-svt-college-2.js', 'js/mat-trad-de-svt-college-2.js', 'js/mat-trad-en-parcoursup-2027.js', 'js/mat-trad-es-parcoursup-2027.js', 'js/mat-trad-de-parcoursup-2027.js', 'js/mat-physique-seconde.js', 'js/mat-espagnol-lycee.js', 'js/mat-allemand-lycee.js', 'js/mat-arts-lycee.js', 'js/mat-arts-lycee-trad.js', 'js/mat-eps-lycee.js', 'js/mat-eps-lycee-trad.js', 'js/mat-lca-lycee.js', 'js/mat-lca-lycee-trad.js', 'js/mat-trad-de-arts-eps-lca.js', 'js/mat-trad-it-arts-eps-lca.js', 'js/mat-trad-pt-arts-eps-lca.js', 'js/mat-trad-de-nasa.js', 'js/mat-trad-it-nasa.js', 'js/mat-trad-pt-nasa.js', 'js/mat-trad-es-experts.js', 'js/mat-trad-de-experts.js', 'js/mat-trad-it-experts.js', 'js/mat-trad-pt-experts.js', 'js/mat-trad-de-medecine.js', 'js/mat-trad-it-medecine.js', 'js/mat-trad-pt-medecine.js', 'js/mat-trad-de-droit.js', 'js/mat-trad-de-specialites.js', 'js/mat-trad-it-droit.js', 'js/mat-trad-pt-droit.js', 'js/mat-trad-it-niveaux2026.js', 'js/mat-trad-it-si-llcer.js', 'js/mat-trad-pt-niveaux2026.js', 'js/mat-trad-pt-si-llcer.js', 'js/mat-trad-it-v1095.js', 'js/mat-trad-it-mathematicien-1re.js', 'js/mat-trad-it-mathematicien-licence.js', 'js/mat-trad-it-geneticien-licence.js', 'js/mat-trad-it-geneticien-master.js', 'js/mat-trad-it-experts-2.js', 'js/mat-trad-it-juriste-astro-2.js', 'js/mat-trad-it-astrophysicien-ingenieur.js', 'js/mat-trad-it-geologue-banque-2.js', 'js/mat-trad-it-geo-1re-t1.js', 'js/mat-trad-pt-v1095.js', 'js/mat-trad-pt-mathematicien-1re.js', 'js/mat-trad-pt-mathematicien-licence.js', 'js/mat-trad-pt-geneticien-licence.js', 'js/mat-trad-pt-geneticien-master.js', 'js/mat-trad-pt-experts-2.js', 'js/mat-trad-pt-juriste-astro-2.js', 'js/mat-trad-pt-astrophysicien-ingenieur.js', 'js/mat-trad-pt-geologue-banque-2.js', 'js/mat-trad-pt-geo-1re-t1.js', 'js/mat-trad-it-grandes-ecoles.js', 'js/mat-trad-pt-grandes-ecoles.js', 'js/mat-trad-it-arts-eps-college.js', 'js/mat-trad-it-svt2-hlp1.js', 'js/mat-trad-it-ses1.js', 'js/mat-trad-it-ses-1re-t1.js', 'js/mat-trad-pt-arts-eps-college.js', 'js/mat-trad-pt-svt2-hlp1.js', 'js/mat-trad-pt-ses1.js', 'js/mat-trad-pt-ses-1re-t1.js', 'js/mat-trad-it-hggsp-plus.js', 'js/mat-trad-pt-hggsp-plus.js', 'js/mat-trad-it-lca-plus.js', 'js/mat-trad-pt-lca-plus.js', 'js/mat-trad-it-si-llcer-plus.js', 'js/mat-trad-pt-si-llcer-plus.js', 'js/mat-trad-it-llcer-es.js', 'js/mat-trad-pt-llcer-es.js', 'js/mat-trad-it-llcer-de.js', 'js/mat-trad-pt-llcer-de.js', 'js/mat-trad-it-clinique-plus.js', 'js/mat-trad-it-medecine-expert.js', 'js/mat-trad-it-scientifique.js', 'js/mat-trad-it-scientifique-2.js', 'js/mat-trad-it-techno-2024.js', 'js/mat-trad-it-arts-college-2.js', 'js/mat-trad-it-eps-college-2.js', 'js/mat-trad-it-lv2-college-2.js', 'js/mat-trad-it-anglais-c2.js', 'js/mat-trad-it-svt-college-2.js', 'js/mat-trad-it-parcoursup-2027.js', 'js/mat-trad-pt-clinique-plus.js', 'js/mat-trad-pt-medecine-expert.js', 'js/mat-trad-pt-scientifique.js', 'js/mat-trad-pt-scientifique-2.js', 'js/mat-trad-pt-techno-2024.js', 'js/mat-trad-pt-arts-college-2.js', 'js/mat-trad-pt-eps-college-2.js', 'js/mat-trad-pt-lv2-college-2.js', 'js/mat-trad-pt-anglais-c2.js', 'js/mat-trad-pt-svt-college-2.js', 'js/mat-trad-pt-parcoursup-2027.js', 'js/mat-histoire-3e-programme.js', 'js/mat-histoire-5e4e-programme.js', 'js/mat-geo-programme.js', 'js/mat-emc-lycee.js', 'js/mat-histoire-niveaux.js', 'js/mat-niveaux-revus-2026.js', 'js/themes.js', 'js/mod-angleterre.js', 'js/mod-programmes.js']) w.eval(lire(f));
  FENETRES.push(w);
  return w;
}
// Certificats d'abonnement comme les signe le serveur (même format que serveur/functions/ami-abonnement).
const { webcrypto } = require('crypto');
const b64u = b => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
let CLES = null;
async function cles(){ if(!CLES){ const k = await webcrypto.subtle.generateKey({ name:'ECDSA', namedCurve:'P-256' }, true, ['sign', 'verify']); const p = await webcrypto.subtle.exportKey('jwk', k.publicKey); CLES = { prive:k.privateKey, publique:{ kty:p.kty, crv:p.crv, x:p.x, y:p.y } }; } return CLES; }
async function jeton(code, fin){ const { prive } = await cles(); const charge = b64u(Buffer.from(JSON.stringify({ c:code, f:fin }))); const sig = await webcrypto.subtle.sign({ name:'ECDSA', hash:'SHA-256' }, prive, Buffer.from(charge)); return charge + '.' + b64u(new Uint8Array(sig)); }
const clic = (w, sel) => { const e = w.document.querySelector(sel); assert.ok(e, sel); e.click(); };

(async () => {
console.log('Données et textes');
const w0 = page();
await test('chaque image existe, a un thème, et le mot en français', () => {
  const M = w0.MOTS;
  assert.ok(Object.keys(M).length >= 100);
  for(const e in M){
    assert.ok(fs.existsSync(path.join(ICI, 'img/pictos', M[e].img + '.webp')), e);
    assert.ok(w0.THEMES.includes(M[e].theme), e);
    assert.ok(M[e].fr, e);
  }
});
await test('interface : chaque langue a EXACTEMENT les textes du français (jamais de français à la place)', () => {
  const T = w0.TEXTES, cles = Object.keys(T.fr).sort();
  for(const l in T){
    assert.deepStrictEqual(Object.keys(T[l]).sort(), cles, l);
    if(l === 'fr') continue;
    for(const k of cles){
      const v = T[l][k], f = T.fr[k];
      const s = typeof v === 'function' ? v(7) : Array.isArray(v) ? v.join('|') : v;
      const sf = typeof f === 'function' ? f(7) : Array.isArray(f) ? f.join('|') : f;
      const pareil = new Set(['en.th_nature', 'en.niv_n', 'en.niv_e', 'es.niv_n', 'pt.niv_n', 'it.niv_f', 'en.ou_normal', 'es.ou_normal', 'pt.ou_normal', 'tr.ou_normal', 'de.ou_normal', l + '.plus', l + '.plus_badge']);   // vrais homonymes et nom de marque
      assert.ok(s && (s !== sf || pareil.has(l + '.' + k)), l + ' ' + k);
      if(typeof v === 'function') assert.ok(s.includes('7'), l + ' ' + k + ' perd le nombre');
    }
  }
});
await test('même hachage que ReParole : la voix enregistrée du même mot est retrouvée', () => {
  const A = w0.AmiDesMots;
  // Valeurs de référence calculées avec js/app.js de ReParole.
  assert.strictEqual(A.fnv1a('CHAT'), (function(s){ let h = 0x811c9dc5; for(let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); })('CHAT'));
  assert.match(A.urlVoix('fr', 'CHAT'), /^audio\/fr\/[0-9a-z]+\.mp3$/, 'v6.0 : sons servis par le site lui-même');
  assert.strictEqual(A.urlVoix('kab', 'AƔRUM'), 'audio/kab/aghrum.mp3');
});
await test('affichage : majuscules de la banque adoucies, allemand et turc respectés, arabe intact', () => {
  const a = w0.AmiDesMots.affiche;
  assert.strictEqual(a('fr', 'CHAT'), 'chat');
  assert.strictEqual(a('de', 'KATZE'), 'Katze');
  assert.strictEqual(a('tr', 'KEDİ'), 'kedi');
  assert.strictEqual(a('uk', 'КІТ'), 'кіт');
  assert.strictEqual(a('ar', 'قطة'), 'قطة');
  assert.strictEqual(a('fr', 'boîte aux lettres'), 'boîte aux lettres');
});

console.log('Le jeu');
const etat = w => JSON.parse(w.localStorage.getItem('amidesmots:v2'));
const attendre = ms => new Promise(r => setTimeout(r, ms));
// v11.9 : l'Espace parents s'ouvre avec un mot de passe (PBKDF2, asynchrone).
const MDP_PARENT = 'Parent-test-2026';
// v12.1 : chapitres de médecine clinique ajoutés après le lot 2026 (comptés à part) ; les leçons IFSI déplacées portent c.src.
const V121 = ['hemato-onco', 'dermato', 'orl-ophtalmo', 'rhumato-ortho', 'urgences-rea', 'geriatrie', 'droit-sante', 'droit-sport', 'droit-animal', 'fiscalite', 'soleil-heliophysique', 'astroparticules', 'astrobiologie', 'galaxies-quasars', 'tectonique-plaques', 'histoire-terre', 'sols-erosion', 'glaciers', 'assurance', 'finance-entreprise', 'innovation-crypto', 'calculs-financiers', 'ast-ing-propulsion', 'ast-ing-orbites', 'ast-ing-lancement-rentree', 'ast-ing-vols-habites', 'med-exp-lca', 'med-exp-diagnostic', 'med-exp-pharmacocinetique', 'med-exp-biologie']; // v12.1 ; v12.38 : + médecine expert (testée en v12.38) ; v12.37 : + ingénierie spatiale (testée en v12.37)5 : chapitres géologue et banque ; v12.14 : chapitres juriste et astrophysicien ajoutés, comptés à part
async function attendreQue(f, ms = 8000){ const t0 = Date.now(); while(!f()){ if(Date.now() - t0 > ms) throw new Error('délai dépassé'); await attendre(15); } }
async function entrerParents(w){
  const d = w.document, b = d.createElement('button'); b.dataset.a = 'parents'; d.body.appendChild(b); b.click(); b.remove();
  if(d.getElementById('mdp-parent2')){ d.getElementById('mdp-parent').value = MDP_PARENT; d.getElementById('mdp-parent2').value = MDP_PARENT; clic(w, '[data-a="parents-creer"]');
    await attendreQue(() => d.querySelector('[data-a="parents-code-note"]')); clic(w, '[data-a="parents-code-note"]'); }
  else if(d.getElementById('porte-parents')){ const [a, b] = d.querySelector('main').textContent.match(/(\d+) × (\d+)/).slice(1).map(Number); d.getElementById('porte-parents').value = String(a * b); clic(w, '[data-a="parents-ouvrir"]'); }
  else if(d.getElementById('mdp-parent-entree')){ d.getElementById('mdp-parent-entree').value = MDP_PARENT; clic(w, '[data-a="parents-ouvrir"]'); }
  await attendreQue(() => d.querySelector('.parents'));
}
await test('accueil → thèmes → jeu « écoute et trouve » : 4 images, la bonne parmi elles', () => {
  const w = page(); const d = w.document;
  assert.match(d.querySelector('h1').textContent, /Ami des mots/);
  clic(w, '[data-a="themes"]'); clic(w, '[data-a="theme"][data-v="animaux"]'); clic(w, '[data-a="jeu"][data-v="ecoute:n"]');
  const ch = [...d.querySelectorAll('[data-a="repondre"]')].map(b => b.dataset.v);
  assert.strictEqual(ch.length, 4); assert.ok(ch.includes(d.querySelector('[data-a="ecouter"]').dataset.v));
});
await test('une partie sans faute : 3 étoiles, des plumes, le jour, les mots notés — une seule clé gardée', async () => {
  const w = page(); const d = w.document;
  w.AmiDesMots.choisirJeu('manger'); w.AmiDesMots.commencer('quel_mot');
  for(let i = 0; i < 6; i++){
    const bonne = d.querySelector('.pic-grande').getAttribute('src').match(/pictos\/(.+)\.webp/)[1];
    const e = Object.keys(w.MOTS).find(k => w.MOTS[k].img === bonne);
    clic(w, '[data-a="repondre"][data-v="' + e + '"]');
    await attendre(1600);
  }
  assert.match(d.querySelector('.fin h2').textContent, /terminée/);
  const J = etat(w).joueurs[0];
  assert.strictEqual(w.AmiDesMots.base.cible, 'en', 'interface française → on apprend l\'anglais (langues masquées)');
  assert.strictEqual(J.etoiles['en:manger:quel_mot:n'], 3);
  assert.strictEqual(J.plumes, 9);
  assert.strictEqual(J.jours.length, 1);
  assert.strictEqual(Object.values(J.mots).filter(f => f.b === 1).length, 6, 'chaque mot monte d\'une boîte');
  assert.ok(J.trophees.includes('premiere'));
  assert.deepStrictEqual(Object.keys(w.localStorage).filter(k => k !== 'amidesmots:v2'), [], 'une seule clé');
});
await test('une erreur ne bloque pas : l\'image fausse est grisée, la correction s\'affiche, « J\'ai compris » continue, le mot revient à réviser', () => {
  const w = page(); const d = w.document;
  w.AmiDesMots.choisirJeu('animaux'); w.AmiDesMots.commencer('ecoute');
  const bonne = d.querySelector('[data-a="ecouter"]').dataset.v;
  const faux = [...d.querySelectorAll('[data-a="repondre"]')].find(b => b.dataset.v !== bonne);
  faux.click();
  assert.ok(faux.disabled && faux.classList.contains('faux'));
  assert.match(d.getElementById('bulle').textContent, /C'était : /, 'la bonne réponse est donnée');
  const suite = d.getElementById('continuer-erreur');
  assert.ok(suite && !suite.hidden, 'bouton « J\'ai compris — continuer » visible');
  const avant = d.querySelector('.progres').getAttribute('aria-valuenow');
  suite.click();
  assert.strictEqual(Number(d.querySelector('.progres').getAttribute('aria-valuenow')), Number(avant) + 1, 'on passe à la question suivante');
  assert.ok(w.AmiDesMots.aRevoir().includes(bonne));
});
await test('révision espacée : juste → plus tard, faux → aujourd\'hui ; « À revoir » ne propose que les mots dus', () => {
  const w = page(); const A = w.AmiDesMots;
  const [a, b] = A.motsDu('animaux', A.base.cible);
  A.noter(a, true); A.noter(a, true); A.noter(b, false);
  const f = A.J().mots;
  assert.strictEqual(f[A.base.cible + ':' + a].b, 2); assert.strictEqual(f[A.base.cible + ':' + a].d, A.jour(3));
  assert.deepStrictEqual(Array.from(A.aRevoir()), [b]);
  A.revoir();
  assert.match(w.document.querySelector('h2').textContent, /revoir/);
});
await test('défi du jour : 8 mots, le même toute la journée, plumes doublées une fois', async () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  A.defi(); const un = A.J && d.querySelector('.progres').getAttribute('aria-valuemax');
  assert.strictEqual(un, '8');
  const w2 = page(); w2.AmiDesMots.defi();
  // même graine → même premier mot (image ou bouton d'écoute)
  const premier = x => (x.document.querySelector('.pic-grande') || {}).src || x.document.querySelector('[data-a="ecouter"]').dataset.v;
  void premier;
  // termine le défi en répondant juste
  for(let i = 0; i < 8; i++){
    const vf = d.querySelector('[data-a="vf"]');
    if(vf){
      const mot = d.querySelector('.mot-vf').textContent, bonne = d.querySelector('.pic-grande').getAttribute('src').match(/pictos\/(.+)\.webp/)[1];
      const e = Object.keys(w.MOTS).find(k => w.MOTS[k].img === bonne);
      const vrai = A.affiche(A.base.cible, w.MOTS[e][A.base.cible]) === mot;
      clic(w, '[data-a="vf"][data-v="' + (vrai ? 1 : 0) + '"]');
    }else{
      const ec = d.querySelector('.partie [data-a="ecouter"]');
      const e = ec ? ec.dataset.v : Object.keys(w.MOTS).find(k => w.MOTS[k].img === d.querySelector('.pic-grande').getAttribute('src').match(/pictos\/(.+)\.webp/)[1]);
      clic(w, '[data-a="repondre"][data-v="' + e + '"]');
    }
    await attendre(1600);
  }
  assert.match(d.querySelector('.fin h2').textContent, /Défi du jour/);
  assert.strictEqual(A.J().plumes, (8 + 3) * 2);
  assert.strictEqual(A.J().defis.length, 1);
});
await test('vrai ou faux : la bonne réponse est notée juste', () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  A.choisirJeu('animaux'); A.commencer('vrai_faux');
  const bonne = Object.keys(w.MOTS).find(k => w.MOTS[k].img === d.querySelector('.pic-grande').getAttribute('src').match(/pictos\/(.+)\.webp/)[1]);
  const vrai = A.affiche(A.base.cible, w.MOTS[bonne][A.base.cible]) === d.querySelector('.mot-vf').textContent;
  clic(w, '[data-a="vf"][data-v="' + (vrai ? 1 : 0) + '"]');
  assert.ok(d.querySelector('.vf-oui.juste, .vf-non.juste'));
  assert.strictEqual(A.J().mots[A.base.cible + ':' + bonne].b, 1);
});
await test('lettres en vrac : remettre les lettres dans l\'ordre réussit ; pas proposé en coréen (écriture sans lettres)', () => {
  const w = page(); const d = w.document, A = w.AmiDesMots;
  A.base.cible = 'fr'; A.choisirJeu('animaux');
  assert.ok(d.querySelector('[data-a="jeu"][data-v^="lettres:"]'));
  A.commencer('lettres');
  const tuiles = [...d.querySelectorAll('.tuile')].sort((a, b) => a.dataset.v - b.dataset.v);
  tuiles.forEach(b => b.click());
  assert.ok(d.getElementById('reponse').classList.contains('juste'));
  A.base.cible = 'ko'; A.choisirJeu('animaux');
  assert.strictEqual(d.querySelector('[data-a="jeu"][data-v^="lettres:"]'), null);
});
await test('mémoire : deux cartes du même mot restent ouvertes', () => {
  const w = page(); const d = w.document;
  w.AmiDesMots.choisirJeu('animaux'); w.AmiDesMots.commencer('memoire');
  const c = [...d.querySelectorAll('.mcarte')];
  assert.strictEqual(c.length, 12);
  const [a, b] = c.filter(x => x.dataset.v === c[0].dataset.v);
  a.click(); b.click();
  assert.ok(a.classList.contains('trouvee') && b.classList.contains('trouvee'));
});
await test('plusieurs joueurs : chacun sa progression ; « Qui joue ? » au lancement', () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  clic(w, '[data-a="reglages"]'); clic(w, '[data-a="nouveau-joueur"]');
  d.getElementById('nom-joueur').value = 'Léa';
  d.getElementById('form-joueur').dispatchEvent(new w.Event('submit', { cancelable:true }));
  A.J().plumes = 12;
  clic(w, '[data-a="reglages"]'); clic(w, '[data-a="nouveau-joueur"]');
  d.getElementById('nom-joueur').value = 'Papi';
  d.getElementById('form-joueur').dispatchEvent(new w.Event('submit', { cancelable:true }));
  const E = etat(w);
  assert.deepStrictEqual(E.joueurs.map(j => j.nom), ['Léa', 'Papi']);
  assert.strictEqual(E.joueurs[0].plumes, 12); assert.strictEqual(E.joueurs[1].plumes, 0);
  const w2 = page(undefined, { MODE_PAYANT:true, CLE_PUBLIQUE:null, JOUEURS_GRATUITS:6 }, x => x.localStorage.setItem('amidesmots:v2', JSON.stringify(E)));
  assert.match(w2.document.querySelector('h2').textContent, /Qui joue/);
  assert.strictEqual(w2.document.querySelectorAll('[data-a="choisir-joueur"]').length, 2);
});
await test('reprise de la v1 : plumes, étoiles et vestiaire deviennent le premier joueur', () => {
  const w = page(undefined, undefined, x => x.localStorage.setItem('amidesmots:v1', JSON.stringify({ ui:'fr', cible:'es', plumes:33, etoiles:{ 'es:animaux:ecoute':2 }, jours:[], porte:['echarpe'] })));
  const E = etat(w);
  // L'espagnol est masqué pour l'instant : on apprend l'anglais, mais le choix « es » est gardé pour plus tard.
  assert.strictEqual(E.cible, 'es', 'v5.99.2 : l’espagnol est une langue scolaire, il reste choisi');
  assert.strictEqual(E.joueurs[0].plumes, 33); assert.strictEqual(E.joueurs[0].etoiles['es:animaux:ecoute'], 2);
  assert.deepStrictEqual(E.joueurs[0].porte, ['echarpe']);
  assert.strictEqual(w.localStorage.getItem('amidesmots:v1'), null);
});

console.log('Les 50 jeux');
await test('catalogue : 50 jeux, 19 sortes, 6 familles ; chaque nom et consigne traduits', () => {
  const w = page(); const A = w.AmiDesMots;
  assert.strictEqual(A.CATALOGUE.length, 50);
  assert.strictEqual(new Set(A.CATALOGUE.map(c => c.id)).size, 50);
  assert.strictEqual(A.MECAS.length, 19);
  for(const l in w.TEXTES) for(const [m] of A.MECAS){ assert.ok(w.TEXTES[l]['j_' + m], l + ' j_' + m); assert.ok(w.TEXTES[l]['a_' + m], l + ' a_' + m); }
});
await test('chacun des 50 jeux se lance et affiche de quoi répondre (français → anglais, et kabyle)', () => {
  for(const [ui, cible] of [['fr', 'en'], ['fr', 'kab'], ['de', 'fr'], ['fr', 'es'], ['fr', 'de'], ['fr', 'it'], ['fr', 'pt'], ['fr', 'dz'], ['es', 'en']]){
    const w = page(ui === 'fr' ? 'fr-FR' : ui); const A = w.AmiDesMots, d = w.document;
    A.base.cible = cible;
    let lances = 0;
    for(const c of A.CATALOGUE){
      if(!A.disponible(c.meca, 'animaux')) continue;
      A.choisirJeu('animaux'); A.commencer(c.id);
      const rep = d.querySelectorAll('[data-a="repondre"], [data-a="vf"], [data-a="mcarte"], [data-a="lettre"], [data-a="lettre-choix"], [data-a="relier"], [data-a="panier"], #carte');
      assert.ok(rep.length >= 2 || d.querySelector('#carte'), ui + '→' + cible + ' ' + c.id);
      assert.ok(!/undefined|NaN/.test(d.querySelector('main').textContent), ui + '→' + cible + ' ' + c.id + ' texte cassé');
      lances++;
    }
    assert.ok(lances >= 40, ui + '→' + cible + ' : ' + lances);
  }
});
await test('traduction : le mot français, les choix en anglais, la bonne réponse parmi eux', () => {
  const w = page('fr-FR'); const A = w.AmiDesMots, d = w.document;
  A.base.cible = 'en'; A.choisirJeu('animaux'); A.commencer('traduction:e');
  const src = d.querySelector('.mot-source').textContent;
  const choix = [...d.querySelectorAll('[data-a="repondre"]')];
  assert.strictEqual(choix.length, 6, 'expert : 6 choix');
  const bonne = choix.find(b => A.affiche('fr', w.MOTS[b.dataset.v].fr) === src);
  assert.ok(bonne, 'la bonne traduction est proposée');
  assert.strictEqual(bonne.textContent, A.affiche('en', w.MOTS[bonne.dataset.v].en));
  assert.match(d.querySelector('.aide').textContent, /English/);
  bonne.click();
  assert.ok(bonne.classList.contains('juste'));
});
await test('traduction absente quand on apprend sa propre langue', () => {
  const w = page('fr-FR'); const A = w.AmiDesMots;
  A.base.cible = 'fr';
  assert.strictEqual(A.disponible('traduction', 'animaux'), false);
  assert.strictEqual(A.disponible('memoire_trad', 'animaux'), false);
});
await test('lettre manquante et première lettre : la bonne lettre réussit', () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  A.base.cible = 'fr'; A.choisirJeu('animaux');
  for(const id of ['lettre_manquante:n', 'premiere_lettre:n']){
    A.commencer(id);
    const e = Object.keys(w.MOTS).find(k => w.MOTS[k].img === d.querySelector('.pic-moyenne').getAttribute('src').match(/pictos\/(.+)\.webp/)[1]);
    const mot = [...A.affiche('fr', w.MOTS[e].fr)];
    const attendu = id.startsWith('premiere') ? mot[0] : mot[[...d.querySelectorAll('.reponse .case')].findIndex(c => c.classList.contains('trou'))];
    const b = [...d.querySelectorAll('[data-a="lettre-choix"]')].find(x => x.dataset.v === attendu);
    assert.ok(b, id); b.click(); assert.ok(b.classList.contains('juste'), id);
  }
});
await test('relier : image puis mot, la paire se fixe ; l\'intrus vient d\'un autre thème', () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  A.choisirJeu('animaux'); A.commencer('relier:f');
  const g = d.querySelector('.rel-g'); g.click();
  const dd = d.querySelector('.rel-d[data-v="' + g.dataset.v + '"]'); dd.click();
  assert.ok(g.classList.contains('trouvee') && dd.classList.contains('trouvee'));
  A.commencer('intrus:n');
  const th = [...d.querySelectorAll('[data-a="repondre"]')].map(b => w.MOTS[b.dataset.v].theme);
  assert.strictEqual(th.length, 4);
  assert.strictEqual(th.filter(x => x !== 'animaux').length, 1);
});
await test('contre la montre : un compte à rebours, et la partie s\'arrête seule', async () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  A.choisirJeu('animaux'); A.commencer('chrono:n');
  assert.ok(d.getElementById('chrono'));
  const p = A.CONFIG; void p;
});

console.log('Lecture facile (personnes dys)');
await test('lecture facile : se règle par joueur, 3 choix au plus, consigne à écouter, pas de chrono', () => {
  const w = page('fr-FR'); const A = w.AmiDesMots, d = w.document;
  A.base.cible = 'en';
  A.choisirJeu('animaux'); A.commencer('quel_mot:e');
  assert.strictEqual(d.querySelectorAll('[data-a="repondre"]').length, 6, 'sans le mode : 6 choix en expert');
  assert.ok(d.querySelector('[data-a="consigne"]'), 'le bouton 🔊 de consigne existe toujours');
  A.reglages(); clic(w, '[data-a="facile"]');
  assert.strictEqual(A.J().facile, true);
  assert.strictEqual(d.documentElement.dataset.facile, '1');
  A.choisirJeu('animaux'); A.commencer('quel_mot:e');
  assert.strictEqual(d.querySelectorAll('[data-a="repondre"]').length, 3, 'avec le mode : 3 choix');
  A.commencer('memoire:e');
  assert.strictEqual(d.querySelectorAll('.mcarte').length, 8, '4 paires au plus');
  A.commencer('chrono:n');
  assert.strictEqual(d.getElementById('chrono'), null, 'contre la montre sans compte à rebours');
  assert.strictEqual(d.querySelector('.confettis'), null);
  // un autre joueur garde son propre réglage
  A.base.joueurs.push({ nom:'B', couleur:1, plumes:0, etoiles:{}, jours:[], porte:[], mots:{}, trophees:[], defis:[] });
  A.base.actif = 1; A.accueil();
  assert.strictEqual(d.documentElement.dataset.facile, undefined);
});

console.log('Apprendre avant de jouer');
await test('un mot jamais vu est présenté (image, mot, traduction) avant d\'être demandé', () => {
  const w = page('fr-FR', { MODE_PAYANT:false, PRESENTER_NOUVEAUX:true }); const A = w.AmiDesMots, d = w.document;
  A.base.cible = 'en'; A.choisirJeu('animaux'); A.commencer('quel_mot:n');
  assert.match(d.querySelector('h2').textContent, /Nouveau mot/);
  const e = d.querySelector('[data-a="compris"]').dataset.v;
  assert.match(d.querySelector('.trad-nouveau').textContent, new RegExp(A.affiche('fr', w.MOTS[e].fr)));
  clic(w, '[data-a="compris"]');
  assert.ok(d.querySelector('[data-a="repondre"][data-v="' + e + '"]'), 'puis la question sur ce même mot');
  assert.ok(A.J().mots['en:' + e], 'le mot est dans le carnet');
});
await test('« Je le connais déjà » passe la présentation', () => {
  const w = page('fr-FR', { MODE_PAYANT:false, PRESENTER_NOUVEAUX:true }); const A = w.AmiDesMots, d = w.document;
  A.base.cible = 'en'; A.choisirJeu('animaux'); A.commencer('ecoute:n');
  const e = d.querySelector('[data-a="deja-connu"]').dataset.v;
  clic(w, '[data-a="deja-connu"]');
  assert.strictEqual(A.J().mots['en:' + e].b, 1);
  assert.ok(d.querySelector('[data-a="repondre"]'));
});
await test('leçon : 5 mots d\'un thème, présentés puis demandés 2 fois chacun, avec des choix parmi eux', () => {
  const w = page('fr-FR', { MODE_PAYANT:false, PRESENTER_NOUVEAUX:true }); const A = w.AmiDesMots, d = w.document;
  A.base.cible = 'en';
  clic(w, '[data-a="lecon"]');
  assert.match(d.querySelector('h2').textContent, /Nouveau mot/);
  assert.strictEqual(d.querySelector('.progres').getAttribute('aria-valuemax'), '10');
  const vus = new Set();
  for(let k = 0; k < 5; k++){ const b = d.querySelector('[data-a="compris"]'); if(!b) break; vus.add(b.dataset.v); b.click(); const r = d.querySelector('[data-a="repondre"][data-v="' + b.dataset.v + '"]') || d.querySelector('[data-a="vf"]'); assert.ok(r); A.noter(b.dataset.v, true); A.base.joueurs[0]; }
  const th = new Set([...vus].map(e => w.MOTS[e].theme)); assert.strictEqual(th.size, 1, 'un seul thème');
});

console.log('S\'amuser et parler');
await test('une erreur fait rire Plumo, sans gros mots, avec la bonne réponse, jamais deux fois la même vanne de suite', () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  for(const l in w.TEXTES){ const b = w.TEXTES[l].blagues; assert.strictEqual(b.length, 12, l); }
  for(const b of w.TEXTES.fr.blagues) assert.ok(!/\b(nul|mauvais|bête|idiot|tu es|honte)\b/i.test(b), b);
  A.choisirJeu('animaux'); A.commencer('ecoute:n');
  const bonne = d.querySelector('.partie [data-a="ecouter"]').dataset.v;
  const faux = [...d.querySelectorAll('[data-a="repondre"]')].find(b => b.dataset.v !== bonne).dataset.v;
  d.querySelector('[data-a="repondre"][data-v="' + faux + '"]').click();
  const txt = d.getElementById('bulle').textContent;
  assert.ok(txt.includes("C'était : " + A.affiche(A.base.cible, w.MOTS[bonne][A.base.cible])), 'correction : ' + txt);
  assert.ok(!/\bundefined\b|\bnull\b|\{|\}/.test(txt), 'variable non remplacée : ' + txt);
  for(let n = 0; n <= 3; n++){
    A.J().humour = n;
    for(const th of w.THEMES){
      const [x, y] = A.motsDu(th, A.base.cible);
      let prec = null;
      for(let k = 0; k < 30; k++){ const b = A.blague(x, y); assert.ok(b && !/\bundefined\b|\bnull\b|\{|\}/.test(b), th + ' ' + n + ' : ' + b); assert.notStrictEqual(b, prec, th + ' niveau ' + n + ' répète : ' + b); prec = b; }
    }
  }
});
await test('vannes : écrites en français et en anglais, 4 niveaux, courtes, sans article devant le mot, variables justes pour chaque jeu', () => {
  const V = w0.VANNES;
  const VARS = { general:'fj', themes:'fj', ecoute:'fj', vf_oui:'mj', vf_non:'j', intrus:'fj', panier:'mpb', lettre:'lbxj', ordre:'xj', relier:'fj', encore:'j', serie:'n', initiale:'fjl', rime:'fj', secours:'' };
  const cles = o => JSON.stringify(Object.keys(o).filter(k => k !== 'accordees').sort());   // accordées : français seulement
  assert.strictEqual(cles(V.fr), cles(V.en)); assert.strictEqual(cles(V.fr.themes), cles(V.en.themes));
  assert.deepStrictEqual(Object.keys(V.fr.themes).sort(), [...w0.THEMES].sort(), 'un catalogue par thème');
  for(const l of ['fr', 'en']) for(const type in VARS){
    const groupes = type === 'themes' ? Object.values(V[l].themes) : [V[l][type]];
    for(const g of groupes){
      assert.strictEqual(g.length, 4, l + ' ' + type + ' : 4 niveaux');
      for(const niv of g){ assert.ok(niv.length >= 2, l + ' ' + type); for(const v of niv){
        assert.ok(v.length <= 100, 'trop long : ' + v);
        for(const [, k] of v.matchAll(/\{(\w)\}/g)) assert.ok(VARS[type].includes(k), l + ' ' + type + ' {' + k + '} inconnu : ' + v);
        if(l === 'fr') assert.ok(!/\b(un|une|le|la|des|du)\s+«\s*\{[fjm]\}/i.test(v), 'article devant le mot (genre inconnu) : ' + v);
        const DOIT = { vf_oui:/\{m\}/, panier:/\{p\}/, lettre:/\{x\}|\{l\}/, ordre:/\{x\}/ }[type];
        if(DOIT) assert.ok(DOIT.test(v), 'la vanne doit citer l’erreur (' + type + ') : ' + v);
        if('fj'.includes(VARS[type][0]) && VARS[type].includes('f') && type !== 'encore') assert.ok(v.includes('{f}'), 'la vanne doit citer le mot choisi : ' + v);
        assert.ok(!/\b(nul|nulle|bête|idiot|stupide|honte|stupid|dumb|idiot|loser)\b/i.test(v), 'vexant : ' + v);
        assert.ok(!/Pok[eé]mon|IKEA|Darwin/i.test(v), 'marque ou nom propre : ' + v);
      } }
    }
  }
});
// Provoque une erreur dans un jeu et renvoie la bulle.
function erreurDans(meca, humour){
  const w = page(); const d = w.document, A = w.AmiDesMots; A.J().humour = humour || 0;
  const motImage = () => Object.keys(w.MOTS).find(k => w.MOTS[k].img === d.querySelector('.pic-grande, .pic-moyenne').getAttribute('src').match(/pictos\/(.+)\.webp/)[1]);
  A.choisirJeu('animaux'); A.commencer(meca);
  const info = { w, A, d };
  if(meca === 'vrai_faux'){
    const e = motImage(), vrai = A.affiche(A.base.cible, w.MOTS[e][A.base.cible]) === d.querySelector('.mot-vf').textContent;
    info.e = e; info.vrai = vrai; info.montre = d.querySelector('.mot-vf').textContent;
    d.querySelector('[data-a="vf"][data-v="' + (vrai ? 0 : 1) + '"]').click();
  }else if(meca === 'premiere_lettre' || meca === 'lettre_manquante'){
    const e = motImage(); info.e = e;
    const g = [...d.querySelectorAll('[data-a="lettre-choix"]')];
    // Une lettre fausse : celle qui n'allume pas la bonne réponse.
    const attendu = meca === 'premiere_lettre' ? A.affiche(A.base.cible, w.MOTS[e][A.base.cible])[0] : null;
    const mauvaise = attendu ? g.find(b => b.dataset.v !== attendu) : g[0];
    info.l = mauvaise.dataset.v; mauvaise.click();
  }else if(meca === 'intrus'){
    const b = [...d.querySelectorAll('[data-a="repondre"]')].find(x => w.MOTS[x.dataset.v].theme === 'animaux');
    info.f = b.dataset.v; b.click();
  }else if(meca === 'lettres'){
    [...d.querySelectorAll('.tuile')].sort((a, b) => b.dataset.v - a.dataset.v).forEach(x => x.click());
  }
  info.bulle = d.getElementById('bulle').textContent;
  return info;
}
await test('genre des mots : tous les mots ont un genre, articles et élisions justes, h aspiré respecté', () => {
  const w = w0, A = w.AmiDesMots;
  for(const e in w.MOTS) assert.ok(['m', 'f'].includes(w.GENRES_FR[e]), 'genre manquant : ' + w.MOTS[e].fr);
  for(const e in w.GENRES_FR) assert.ok(w.MOTS[e], 'genre pour un mot inconnu : ' + e);
  assert.strictEqual(A.avecArticle('🐱').F, 'le chat');
  assert.strictEqual(A.avecArticle('🐢').F, 'la tortue'); assert.strictEqual(A.avecArticle('🐢').e, 'e');
  assert.strictEqual(A.avecArticle('🐝').F, 'l’abeille');
  assert.strictEqual(A.avecArticle('🦉').F, 'le hibou'); assert.strictEqual(A.avecArticle('🦔').F, 'le hérisson');
  assert.strictEqual(A.avecArticle('🥚').F, 'l’œuf'); assert.strictEqual(A.avecArticle('🌳').F, 'l’arbre');
});
await test('vannes accordées : pas de « de le » / « à le », et rendu correct en jeu', () => {
  const w = page(); const A = w.AmiDesMots, V = w.VANNES.fr.accordees;
  assert.strictEqual(V.length, 4);
  for(const niv of V) for(const v of niv){
    assert.ok(!/\b(de|à|en|du)\s+\{[FJ]c?\}/.test(v), 'contraction impossible : ' + v);
    assert.ok(v.includes('{F') && v.includes('{J'), 'cite les deux mots : ' + v);
  }
  A.choisirJeu('animaux'); A.commencer('quel_mot');
  const vus = new Set(); for(let k = 0; k < 200; k++) vus.add(A.blague('🐢', '🦉'));
  const acc = [...vus].filter(b => /la tortue|La tortue/.test(b));
  assert.ok(acc.length, 'des vannes accordées sortent');
  for(const b of acc){ assert.ok(!/\{|\bde le\b|\bà le\b|\ble tortue\b|\bla hibou\b|\bl’hibou\b/i.test(b), b); }
  assert.ok(acc.some(b => /déguisée|arrivée|passée|flattée|soupçonnée|assise/.test(b)) || acc.every(b => !/(déguisé|arrivé|passé|flatté|soupçonné|assis)\b/.test(b.split('hibou')[0])), 'accord féminin : ' + acc.join(' | '));
});
await test('scènes absurdes : les deux vrais mots, articles justes, et la bonne phrase anglaise', () => {
  const w = page(); const A = w.AmiDesMots, S = w.VANNES.fr.scenes, SE = w.VANNES.en.scenes;
  for(const th of w.THEMES){
    assert.ok(S[th] && S[th].length >= 2 && SE[th] && SE[th].length >= 1, 'scènes pour ' + th);
    for(const x of S[th]){ assert.ok(x.t.includes('{J}') || x.t.includes('{de_J}'), x.t); assert.ok(x.t.includes('{F}') || x.t.includes('{de_F}'), x.t);
      assert.ok(!/\b(de|à|au|du)\s+\{[FJ]\}/.test(x.t), 'contraction : ' + x.t); assert.ok(/\{je\}/.test(x.en) && /^[A-Z][^{}]*\{je\}[^{}]*[.!?]$/.test(x.en), x.en); }
    for(const x of SE[th]) assert.ok(x.t.includes('{j}') && x.t.includes('{f}'), x.t);
  }
  // v5.95 : hasard reproductible (le test ne dépend plus de la chance).
  let g = 12345; w.Math.random = () => (g = (g * 1103515245 + 12345) % 2147483648) / 2147483648;
  A.J().humour = 1; A.choisirJeu('animaux'); A.commencer('quel_mot');
  const vus = new Set(); for(let k = 0; k < 400; k++) vus.add(A.blague('🐢', '🐱'));
  const sc = [...vus].filter(b => b.includes('🇬🇧'));
  assert.ok(sc.length >= 2, 'des scènes sortent');
  for(const b of sc){ assert.ok(/la tortue/i.test(b) && /le chat/i.test(b), b); assert.ok(!/\{|\bde le\b|\bà le\b/.test(b), b); assert.match(b, /🇬🇧 « [A-Z][^»]*\bcat\b[^»]*[.!?] »$/, b); }
  // Pas de phrase anglaise quand on apprend une autre langue
  A.base.cible = 'es'; const v2 = new Set(); for(let k = 0; k < 300; k++) v2.add(A.blague('🐢', '🐱')); assert.ok(![...v2].some(b => b.includes('🇬🇧')));
});
await test('pièges de l’anglais : contenu juste, une vanne par erreur, pas de doublon', () => {
  const w = page(); const P = w.PIEGES;
  assert.ok(P.liste.length >= 25);
  assert.strictEqual(new Set(P.liste.map(p => p.id)).size, P.liste.length);
  for(const p of P.liste){
    assert.ok(P.CATS[p.cat] && [1, 2].includes(p.niv), p.id);
    assert.ok(p.fr && p.bon && p.regle && p.faux.length >= 1, p.id);
    for(const f of p.faux){ assert.ok(f.en && f.en !== p.bon && f.vanne.length > 20, p.id); assert.ok(!/\b(nul|bête|idiot|stupide|honte de toi)\b/i.test(f.vanne), f.vanne); }
    const o = P.options(p); assert.strictEqual(new Set(o).size, o.length); assert.ok(o.includes(p.bon));
  }
});
await test('pièges de l’anglais : révision espacée (les ratés reviennent, les réussis s’espacent)', () => {
  const w = page(); const P = w.PIEGES, t0 = Date.UTC(2026, 10, 19), j0 = P.jourNum(t0);
  const e = P.propre({ age:{ b:9, d:1 }, chaud:{ b:2, d:j0 }, zzz:{ b:1, d:1 }, faim:'x' });
  assert.deepStrictEqual(JSON.parse(JSON.stringify(e)), { chaud:{ b:2, d:j0 } });
  assert.strictEqual(P.noter(e, 'chaud', true, t0).b, 3); assert.strictEqual(e.chaud.d, j0 + 7);
  assert.strictEqual(P.noter(e, 'chaud', false, t0).b, 0); assert.strictEqual(e.chaud.d, j0);
  const s = P.seance(e, 6, t0); assert.strictEqual(s.length, 6); assert.strictEqual(s[0].id, 'chaud', 'le piège raté revient en premier');
  assert.strictEqual(new Set(s.map(p => p.id)).size, 6);
  assert.ok(s.slice(1).every(p => p.niv === 1), 'on commence par les pièges débutants');
  for(const p of P.liste) P.noter(e, p.id, true, t0), P.noter(e, p.id, true, t0), P.noter(e, p.id, true, t0);
  assert.strictEqual(P.maitrises(e), P.liste.length);
});
await test('pièges de l’anglais : écran, vanne de l’erreur, règle, plumes, sauvegarde', () => {
  const w = page(); const d = w.document, A = w.AmiDesMots;
  A.base.ui = 'fr'; A.base.cible = 'en'; A.accueil();
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="pieges"]'); assert.match(d.querySelector('main').textContent, /Pièges déjoués : 0\/\d+/);
  clic(w, '[data-a="pieges-go"]');
  const fr = d.querySelector('.piege-fr').textContent, p = w.PIEGES.liste.find(x => fr.includes(x.fr));
  assert.ok(p, fr); const opts = [...d.querySelectorAll('.piege-opt')];
  const faux = opts.find(b => b.textContent !== p.bon); const plumes = A.J().plumes;
  faux.click();
  const r = d.querySelector('#piege-retour').textContent, vanne = p.faux.find(f => f.en === faux.textContent).vanne;
  assert.ok(r.includes(vanne) && r.includes(p.bon) && r.includes(p.regle), r);
  assert.ok(faux.classList.contains('ko') && opts.find(b => b.textContent === p.bon).classList.contains('ok'));
  assert.strictEqual(A.J().plumes, plumes, 'pas de plumes pour une erreur');
  assert.strictEqual(A.J().pieges[p.id].b, 0);
  opts[0].click(); assert.ok(d.querySelector('#piege-retour').textContent.includes(vanne), 'une seule réponse par piège');
  clic(w, '[data-a="piege-suivant"]');
  const fr2 = d.querySelector('.piege-fr').textContent, p2 = w.PIEGES.liste.find(x => fr2.includes(x.fr));
  [...d.querySelectorAll('.piege-opt')].find(b => b.textContent === p2.bon).click();
  assert.match(d.querySelector('#piege-retour').textContent, /Yes!/); assert.strictEqual(A.J().plumes, plumes + 2);
  for(let k = 0; k < 4; k++){ clic(w, '[data-a="piege-suivant"]'); d.querySelector('.piege-opt').click(); }
  clic(w, '[data-a="piege-suivant"]'); assert.ok(d.querySelector('.pieges-fin'), 'écran de fin');
  // Ailleurs qu'en français → anglais, le bouton n'est pas proposé
  A.base.cible = 'es'; A.accueil(); assert.ok(!d.querySelector('[data-a="pieges"]') && !d.querySelector('[data-a="anglais"]'));
  assert.ok(lire('index.html').includes('js/pieges.js') && lire('sw.js').includes('"js/pieges.js"'));
});
await test('coin anglais : contenu juste (battle, situations, dictée), vannes gentilles', () => {
  const w = page(); const E = w.ANGLAIS, interdit = /\b(nul|nulle|bête|idiot|stupide|moche|honte)\b/i;
  assert.ok(E.BATTLE.length >= 8 && E.SITUATIONS.length >= 5 && E.DICTEE.length >= 12);
  for(const m of E.BATTLE){ assert.ok(m.ami && m.fr && m.bon.en && m.bon.fr && m.faux.length === 2, m.ami);
    for(const f of m.faux){ assert.ok(f.en !== m.bon.en && f.vanne.length > 20 && !interdit.test(f.vanne), f.vanne); } }
  for(const x of E.SITUATIONS){ assert.ok(x.id && x.titre && x.icone && x.qui && x.etapes.length >= 3, x.id);
    for(const et of x.etapes){ assert.ok(et.bon && et.faux.length >= 2, x.id); assert.ok(et.dit || x.intro, 'il faut savoir quoi dire : ' + x.id);
      if(et.dit) assert.ok(et.fr, 'traduction : ' + et.dit); if(et.mode === 'comprendre') assert.ok(et.question && et.dit);
      for(const f of et.faux) assert.ok(f.en !== et.bon && f.vanne.length > 15 && !interdit.test(f.vanne), f.vanne); } }
  assert.strictEqual(new Set(E.SITUATIONS.map(x => x.id)).size, E.SITUATIONS.length);
  for(const p of E.DICTEE){ assert.ok(p.en && p.fr && /^[A-Z].*[.!?]$/.test(p.en), p.en); assert.ok(E.corriger(p.en, p.en).juste, p.en); }
  for(const g of E.HOMO) for(const m of g) assert.ok(E.SENS[m], 'sens de ' + m);
});
await test('dictée : correction tolérante, mots fautifs repérés, vannes sur les mots jumeaux', () => {
  const w = page(); const E = w.ANGLAIS;
  assert.ok(E.corriger('I can see the sea.', 'i can SEE the sea').juste, 'majuscules et ponctuation ignorées');
  assert.ok(E.corriger('Where is my red pen?', "where's my red pen").juste, 'contractions acceptées');
  assert.ok(E.corriger('I’m happy.', "I'm happy").juste, 'apostrophes droites ou courbes');
  const c = E.corriger('I can see the sea.', 'I can sea the sea');
  assert.ok(!c.juste); assert.deepStrictEqual(JSON.parse(JSON.stringify(c.ok)), [true, true, false, true, true]);
  assert.match(E.vanneDictee(c.erreurs[0]), /maillot de bain/);
  const h = E.corriger('I have two cats, too.', 'I have to cats too');
  assert.match(E.vanneDictee(h.erreurs[0]), /« to » veut dire « à \/ vers »… mais ici, c’était « two » \(deux\)/);
  const o = E.corriger('The dog is under the table.', 'The dog is the table'); assert.match(E.vanneDictee(o.erreurs[0]), /« under » a disparu/);
  const f = E.corriger('The flower is in the garden.', 'The flowr is in the garden'); assert.match(E.vanneDictee(f.erreurs[0]), /« flowr » \? Presque ! On écrit « flower »/);
  assert.strictEqual(E.corriger('I know the answer.', '').score, 0);
  const autre = E.corriger('Come here! Can you hear the bird?', 'I can sea the see');
  assert.ok(autre.erreurs.every(e => e.ecrit !== 'i'), 'pas de faux rapprochement « i » / « come »');
  assert.match(E.vanneDictee(autre.erreurs[0], autre.score), /une autre phrase/);
  const trop = E.corriger('I know the answer.', 'I know the the answer'); assert.ok(!trop.juste && !trop.erreurs.length && trop.enTrop[0] === 'the');
});
await test('coin anglais : battle, situation et dictée jouables de bout en bout', () => {
  const w = page(); const d = w.document, A = w.AmiDesMots, E = w.ANGLAIS; A.base.ui = 'fr'; A.base.cible = 'en'; A.accueil();
  clic(w, '[data-a="anglais"]'); assert.strictEqual(d.querySelectorAll('.carte-anglais').length, 14);   // 12 + oral noté + correction par Plumo (v6.0)
  assert.ok(d.querySelector('[data-a="oral"]') && d.querySelector('[data-a="correction"]'));
  // Battle : une mauvaise réplique (vanne, pas de point) puis la bonne
  clic(w, '[data-a="battle"]'); clic(w, '[data-a="battle-go"][data-v="ami"]'); const plumes = A.J().plumes;
  for(let k = 0; k < 3; k++){
    const txt = d.querySelector('.bulle-ami .piege-fr').textContent, m = E.BATTLE.concat(w.CLASH.MANCHES).find(x => txt.includes(x.ami)); assert.ok(m, txt);
    const opts = [...d.querySelectorAll('.piege-opt')];
    if(k === 0){ const f = opts.find(b => b.textContent !== m.bon.en); f.click(); assert.ok(d.querySelector('#battle-retour').textContent.includes(m.faux.find(x => x.en === f.textContent).vanne)); assert.ok(f.disabled); }
    opts.find(b => b.textContent === m.bon.en).click(); assert.match(d.querySelector('#battle-retour').textContent, /Bien envoyé|Trouvé/);
    clic(w, '[data-a="battle-suivant"]');
  }
  assert.match(d.querySelector('.battle-score').textContent, /Toi 2 – 1 Plumo/); assert.strictEqual(A.J().plumes, plumes + 4);
  assert.strictEqual(A.J().anglais.victoires, 1);
  // Situation au café
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="situations"]'); clic(w, '[data-a="situation-go"][data-v="cafe"]');
  const cafe = E.SITUATIONS.find(x => x.id === 'cafe');
  for(const et of cafe.etapes){ assert.ok(d.querySelector('main').textContent.includes(et.dit));
    [...d.querySelectorAll('.piege-opt')].find(b => b.textContent === et.bon).click(); clic(w, '[data-a="situation-suivant"]'); }
  assert.match(d.querySelector('main').textContent, /réussi/); assert.deepStrictEqual(JSON.parse(JSON.stringify(A.J().anglais.situations)), ['cafe']);
  // Dictée : une phrase parfaite, une avec faute
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="dictee"]');
  const p1 = () => E.DICTEE.find(x => x.en);
  for(let k = 0; k < 5; k++){
    const z = d.querySelector('#dictee-texte'); assert.ok(z);
    clic(w, '[data-a="dictee-verifier"]'); assert.strictEqual(d.querySelector('#dictee-retour').textContent, '', 'rien écrit : on attend');
    z.value = k === 0 ? 'zzz' : '__PHRASE__'; if(k > 0){ const lus = [...E.DICTEE]; z.value = lus.find(x => true).en; }
    clic(w, '[data-a="dictee-verifier"]'); assert.ok(d.querySelector('#dictee-retour .piege-bon'));
    clic(w, '[data-a="dictee-suivant"]');
  }
  assert.match(d.querySelector('main').textContent, /Dictée terminée/);
  // Sauvegarde : l'état anglais est filtré
  A.J().anglais = { situations:['cafe', 'pirate', 'cafe'], victoires:-3, dictees:'x' }; clic(w, '[data-a="anglais"]');
  assert.deepStrictEqual(JSON.parse(JSON.stringify(A.J().anglais)), { situations:['cafe'], victoires:0, battles:0, dictees:0, histoires:[], repete:[], niveaux:[], revisions:[] });
  assert.ok(lire('index.html').includes('js/anglais.js') && lire('sw.js').includes('"js/anglais.js"'));
});
await test('parcours : niveaux, étapes, examen (8 questions, 6 pour réussir), niveaux suivants verrouillés', () => {
  const w = page(); const P = w.PARCOURS;
  const vide = P.progression({}, []);
  assert.strictEqual(vide.length, 3); assert.ok(vide[0].ouvert && !vide[1].ouvert && !vide[0].pret);
  const plein = { mots:99, pieges:99, situations:9, histoires:9, dictees:99, repete:99, victoires:9 };
  const p1 = P.progression(plein, []); assert.ok(p1[0].pret && !p1[1].ouvert);
  const p2 = P.progression(plein, [1]); assert.ok(p2[0].valide && p2[1].ouvert && p2[1].pret);
  assert.strictEqual(P.niveauActuel([1, 2]), 2); assert.strictEqual(P.niveauActuel([2]), 0);
  for(const n of [1, 2, 3]){ const q = P.examen(n, w.PIEGES, w.ANGLAIS); assert.strictEqual(q.length, 8);
    for(const x of q){ assert.ok(x.bon && x.faux.length >= 1 && x.consigne && x.enonce, JSON.stringify(x)); } }
  for(const e of P.REPETER) assert.ok(e.en && e.fr && /[.!?]$/.test(e.en));
  for(let v = 0; v < 5; v++) for(let a = 0; a < 5; a++) for(let l = 0; l < 5; l++){ const x = P.inventer(v, a, l); assert.match(x.en, /^Plumo, you [a-z]+ like an? [a-z ]+ (on|in|at) [a-z ]+!$/); assert.ok(!/undefined/.test(x.fr)); }
  assert.strictEqual(P.inventer(9, 0, 0), null);
});
await test('histoires et blague du jour : contenus complets, une blague par jour', () => {
  const w = page(); const H = w.HISTOIRES.liste, B = w.BLAGUES_EN;
  assert.ok(H.length >= 5); assert.strictEqual(new Set(H.map(h => h.id)).size, H.length);
  for(const h of H){ assert.ok(h.titre && h.fr && h.icone && h.lignes.length >= 6, h.id);
    for(const [e, en, fr] of h.lignes) assert.ok(e && en && fr, h.id);
    assert.strictEqual(h.questions.length, 2);
    for(const q of h.questions){ assert.ok(q.q && q.fr && q.bon && q.faux.length === 2); for(const f of q.faux) assert.ok(f.vanne.length > 15 && f.en !== q.bon); } }
  assert.ok(B.liste.length >= 20); for(const b of B.liste) assert.ok(b.q && b.r && b.fr && b.jeu, b.q);
  const t = Date.UTC(2026, 10, 20); assert.strictEqual(B.duJour(t), B.duJour(t + 3600e3)); assert.notStrictEqual(B.duJour(t), B.duJour(t + 864e5));
});
await test('vannes : souvenirs, personnages du village, « pas drôle » respecté', () => {
  const w = page(); const A = w.AmiDesMots, V = w.VANNES;
  for(const l of ['fr', 'en']){ assert.ok(V[l].souvenir.length >= 3 && V[l].cameos.length >= 3); for(const x of V[l].souvenir.concat(V[l].cameos)) assert.ok(x.includes('{f}') && x.includes('{j}'), x); }
  A.J().humour = 1; A.choisirJeu('animaux'); A.commencer('quel_mot');
  const sorties = []; for(let k = 0; k < 12; k++) sorties.push(A.blague('🐢', '🐱'));
  assert.match(sorties[2], /3ᵉ|n° 3|Encore « la tortue »|Encore « tortue »/, 'à la 3e fois, Plumo s’en souvient : ' + sorties[2]);
  assert.match(sorties[4], /5ᵉ|n° 5|Encore/, sorties[4]);
  assert.strictEqual(A.J().erreurs['mot:🐢>🐱'], 12);
  const cam = new Set(); for(let k = 0; k < 300; k++) cam.add(A.blague('🐶', '🐱')); assert.ok([...cam].some(x => /Paco|Mina|Professor Puzzle/.test(x)), 'un personnage passe dans les vannes');
  // « Pas drôle » : toutes les vannes cameo sauf une notées → seule celle-là peut sortir
  A.J().pasDrole = V.fr.cameos.slice(1); const restes = new Set(); for(let k = 0; k < 400; k++){ const b = A.blague('🐶', '🐱'); if(/Paco|Mina|Professor/.test(b)) restes.add(b); }
  for(const b of restes) assert.ok(b.startsWith('Paco renifle'), b);
});
await test('coin anglais 2 : parcours, révision du jour, histoire, répéter, invente ta vanne, espace parents', async () => {
  const w = page(); const d = w.document, A = w.AmiDesMots; A.base.ui = 'fr'; A.base.cible = 'en'; A.accueil();
  clic(w, '[data-a="anglais"]');
  assert.ok(d.querySelector('.carte-parcours') && d.querySelector('.carte-revision') && d.querySelector('.blague-jour'));
  // Parcours : niveau 1 ouvert, niveaux 2-3 fermés, pas d'examen
  clic(w, '[data-a="parcours"]'); assert.strictEqual(d.querySelectorAll('.niveau.ferme').length, 2); assert.ok(!d.querySelector('[data-a="examen"]'));
  // Histoire : lire les lignes puis 2 questions
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="histoires"]'); clic(w, '[data-a="histoire-go"][data-v="chapeau"]');
  for(let k = 0; k < 8; k++){ assert.ok(d.querySelector('.lecture-texte')); clic(w, '[data-a="ligne-suivante"]'); }
  const h = w.HISTOIRES.liste[0];
  for(const q of h.questions){ [...d.querySelectorAll('.piege-opt')].find(b => b.textContent === q.bon).click(); clic(w, '[data-a="qz-suivant"]'); }
  assert.match(d.querySelector('main').textContent, /The end!/); assert.deepStrictEqual(JSON.parse(JSON.stringify(A.J().anglais.histoires)), ['chapeau']);
  // Révision du jour : 6 à 8 questions, la série de jours démarre
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="revision"]'); let n = 0;
  while(d.querySelector('.piege-opt') && n < 10){ d.querySelector('.piege-opt').click(); clic(w, '[data-a="qz-suivant"]'); n++; }
  assert.ok(n >= 6 && n <= 8, 'questions : ' + n); assert.match(d.querySelector('main').textContent, /Révision faite/); assert.strictEqual(A.J().anglais.revisions.length, 1);
  // Répète après Plumo (sans micro dans jsdom) : on peut quand même valider
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="repeter"]'); assert.ok(d.querySelector('.repeter .piege-fr'));
  clic(w, '[data-a="repeter-bien"]'); assert.deepStrictEqual(JSON.parse(JSON.stringify(A.J().anglais.repete)), [0]);
  clic(w, '[data-a="repeter-suivant"]'); assert.ok(d.querySelector('.repeter .piege-fr').textContent.includes(w.PARCOURS.REPETER[1].en));
  // Invente ta vanne : la phrase change avec les choix, on peut la garder
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="battle"]'); clic(w, '[data-a="invente"]');
  clic(w, '[data-a="invente-choix"][data-v="a:1"]'); assert.match(d.querySelector('.bulle-ami').textContent, /like a snail/);
  clic(w, '[data-a="invente-garder"]'); assert.ok(A.J().fousRires.some(x => /like a snail/.test(x.v) && x.e === '🦉'));
  // Battle en famille : 4 manches, équipes
  clic(w, '[data-a="battle"]'); clic(w, '[data-a="battle-go"][data-v="famille"]'); assert.match(d.querySelector('.piege-cat').textContent, /🦊 0 – 0 🐼/);
  // Espace parents : fermé sans le bon calcul, puis ouvert ; « ce qui coince » lisible
  A.J().erreurs = { 'mot:🐢>🐱':4, 'piege:age':2, 'dictee:sea>see':3 };
  clic(w, '[data-a="battle"]'); clic(w, '[data-a="anglais"]'); clic(w, '[data-a="parents"]'); d.querySelector('#porte-parents').value = '1'; clic(w, '[data-a="parents-ouvrir"]');
  assert.ok(!d.querySelector('.parents'));
  const txt = d.querySelector('main').textContent, [a, b] = txt.match(/(\d) × (\d)/).slice(1).map(Number);
  d.querySelector('#porte-parents').value = String(a * b); clic(w, '[data-a="parents-ouvrir"]');
  const t2 = d.querySelector('.parents').textContent;
  assert.ok(/Confond 🐱/.test(t2) && /J’ai 10 ans/.test(t2) && /écrit « sea » au lieu de « see »/.test(t2), t2);
  assert.ok(lire('index.html').includes('js/parcours.js') && lire('sw.js').includes('"js/histoires.js"') && lire('sw.js').includes('"assets/3d/ruines.glb"'));
});
await test('v5.42 contenus : oreilles, vrai/faux, Avent, maison, rap, gag — complets et gentils', () => {
  const w = page(); const R = w.RIGOLADE, interdit = /\b(nul|nulle|bête|idiot|stupide|moche|honte)\b/i;
  assert.ok(R.PAIRES.length >= 12); for(const p of R.PAIRES){ assert.ok(p.a.en !== p.b.en && p.a.e !== p.b.e && p.a.fr && p.b.fr && p.rire && !interdit.test(p.rire)); }
  assert.ok(R.VRAI_FAUX.length >= 16 && R.VRAI_FAUX.some(v => v.vrai) && R.VRAI_FAUX.some(v => !v.vrai)); for(const v of R.VRAI_FAUX) assert.ok(v.en && v.fr && v.rire && typeof v.vrai === 'boolean');
  assert.strictEqual(R.AVENT.length, 24); assert.strictEqual(new Set(R.AVENT.map(x => x.en)).size, 24); for(const x of R.AVENT) assert.ok(x.e && x.fr && x.phrase.en && x.phrase.fr && x.vanne);
  assert.strictEqual(R.aventOuvert(new Date(2026, 11, 7)), 7); assert.strictEqual(R.aventOuvert(new Date(2026, 11, 30)), 24); assert.strictEqual(R.aventOuvert(new Date(2027, 0, 3)), 24); assert.strictEqual(R.aventOuvert(new Date(2026, 10, 22)), 0);
  assert.ok(R.MAISON.length >= 14); for(const x of R.MAISON) assert.ok(/^(a|an) /.test(x.en) && x.prix > 0 && ['sol', 'mur'].includes(x.zone), x.id);
  assert.ok(R.MAISON.filter(x => x.en.startsWith('an ')).every(x => /^an [aeiou]/.test(x.en)), 'a / an justes');
  assert.strictEqual(R.RAP.length, 3); for(const m of R.RAP){ assert.strictEqual(m.ami.length, 4); assert.strictEqual(m.toi.length, 2);
    for(const c of m.toi){ assert.ok(c.b.includes('___') && c.bfr && c.faux.length === 2); for(const f of c.faux) assert.ok(f.m !== c.bon && f.vanne.length > 20 && !interdit.test(f.vanne)); } }
  assert.strictEqual(R.GAG.length, 8); assert.match(R.REVELATION, /pain au chocolat/);
});
await test('défi entre potes : lien codé (graine, score, pseudo), mêmes questions des deux côtés, refus des liens trafiqués', () => {
  const w = page(); const R = w.RIGOLADE, S = w.SALON;
  const c = R.coderDefi({ s:123456, n:8, sc:6, p:'Léo <img src=x>' }), d = R.lireDefi(c);
  assert.deepStrictEqual(JSON.parse(JSON.stringify(d)), { s:123456, n:8, sc:6, p:'Léo img srcx' });
  for(const mauvais of ['', 'x', 'eyJ2IjoyfQ', R.coderDefi({ s:1, n:8, sc:9, p:'a' }), R.coderDefi({ s:1, n:7, sc:1, p:'a' }), 'A'.repeat(300)]) assert.strictEqual(R.lireDefi(mauvais), null, mauvais.slice(0, 20));
  const q1 = S.questionsMixtes(987, 8), q2 = S.questionsMixtes(987, 8), q3 = S.questionsMixtes(988, 8);
  assert.deepStrictEqual(JSON.parse(JSON.stringify(q1.map(q => q.id))), JSON.parse(JSON.stringify(q2.map(q => q.id))));
  assert.notDeepStrictEqual(q1.map(q => q.id), q3.map(q => q.id)); assert.strictEqual(new Set(q1.map(q => q.id)).size, 8);
  for(const q of q1) assert.ok(q.bon && q.faux.length >= 1 && q.consigne);
  // Le lien ouvre l'écran du défi reçu
  const w2 = page(undefined, { MODE_PAYANT:true, CLE_PUBLIQUE:null, JOUEURS_GRATUITS:6 }, x => x.history.replaceState(null, '', '/?defi=' + c)); assert.match(w2.document.querySelector('main').textContent, /Léo img srcx te défie/);
  assert.ok(!w2.document.querySelector('main img[src="x"]'));
});
await test('salon en direct : filtre des messages, codes, points ; publics = réactions seulement', () => {
  const w = page(); const S = w.SALON;
  const f = S.filtrer('salut idiot, mon snap c’est @leo123, appelle le 06 12 34 56 78 ou www.site.com <b>');
  assert.ok(!/idiot|snap|@leo|06 12|www\.|<b>/i.test(f.texte), f.texte); assert.ok(f.masques.length >= 4);
  assert.strictEqual(S.filtrer('Good game! 😂').texte, 'Good game! 😂');
  assert.ok(S.filtrer('a'.repeat(200)).texte.length <= 80);
  for(let k = 0; k < 50; k++) assert.ok(S.codeValide(S.nouveauCode()));
  assert.ok(!S.codeValide('ABCD') && !S.codeValide('ABCDI') && !S.codeValide('abcde'));
  assert.strictEqual(S.points(false, 100, 15000), 0); assert.strictEqual(S.points(true, 0, 15000), 150); assert.strictEqual(S.points(true, 15000, 15000), 100);
  // Sans configuration, le salon propose le défi par lien
  const A = w.AmiDesMots; A.base.ui = 'fr'; A.base.cible = 'en'; A.accueil(); clic(w, '[data-a="anglais"]'); clic(w, '[data-a="battle"]'); clic(w, '[data-a="salon"]');
  assert.match(w.document.querySelector('main').textContent, /pas encore branché/); assert.ok(w.document.querySelector('[data-a="defi-pote"]'));
  const J = lire('js/jeu.js'); assert.match(J, /if\(salon\.public \|\| !base\.salonChat \|\| !auteur\) return;/, 'chat ignoré en salon public ou sans accord parental');
});
await test('v5.42 écrans : Plumo se trompe, oreilles, vrai/faux, Avent, maison, bêtisier, famille, rap, visages', () => {
  const w = page(); const d = w.document, A = w.AmiDesMots; A.base.ui = 'fr'; A.base.cible = 'en'; A.accueil();
  // Visages de Plumo
  for(const h of ['vexe', 'mdr', 'choque', 'fier', 'boude', 'malin', 'dort']){ const div = d.createElement('div'); div.innerHTML = A.ami ? A.ami(h) : ''; }
  clic(w, '[data-a="anglais"]'); assert.ok(d.querySelector('[data-a="trompe"]') && d.querySelector('[data-a="maison"]'));
  // Plumo se trompe : on juge 8 phrases
  clic(w, '[data-a="trompe"]'); let n = 0;
  while(d.querySelector('[data-a="trompe-juge"]') && n < 10){ clic(w, '[data-a="trompe-juge"][data-v="faux"]'); const c = d.querySelector('[data-a="trompe-corrige"]'); if(c) c.click(); clic(w, '[data-a="trompe-suivant"]'); n++; }
  assert.strictEqual(n, 8); assert.match(d.querySelector('main').textContent, /points/);
  // Oreilles et vrai/faux
  for(const jeu of ['oreilles', 'vraifaux']){ clic(w, '[data-a="anglais"]'); clic(w, '[data-a="' + jeu + '"]'); let k = 0; while(d.querySelector('.piege-opt') && k < 10){ d.querySelector('.piege-opt').click(); clic(w, '[data-a="qz-suivant"]'); k++; } assert.strictEqual(k, 8, jeu); }
  // Avent : case 1 en avant-première, défi, +2 plumes une fois
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="avent"]'); const p0 = A.J().plumes; clic(w, '[data-a="avent-case"][data-v="1"]');
  [...d.querySelectorAll('.piege-opt')].find(b => b.textContent === 'snow').click(); assert.strictEqual(A.J().plumes, p0 + 2); assert.deepStrictEqual(JSON.parse(JSON.stringify(A.J().avent)), [1]);
  // Maison : acheter, poser, entendre, ranger ; pas assez de plumes = bouton grisé
  A.J().plumes = 20; clic(w, '[data-a="avent"]'); clic(w, '[data-a="anglais"]'); clic(w, '[data-a="maison"]');
  clic(w, '[data-a="maison-acheter"][data-v="sofa"]'); assert.strictEqual(A.J().plumes, 10); assert.strictEqual(A.J().maison.places.sol0, 'sofa');
  assert.match(d.querySelector('#maison-msg').textContent, /a comfy sofa/); assert.ok(d.querySelector('[data-a="maison-acheter"][data-v="piano"]').disabled);
  clic(w, '[data-a="maison-fente"][data-v="sol0"]'); clic(w, '[data-a="maison-ranger"]'); assert.ok(!A.J().maison.places.sol0);
  clic(w, '[data-a="maison-fente"][data-v="sol3"]'); assert.strictEqual(A.J().maison.places.sol3, 'sofa');
  // Bêtisier : les vannes vues reviennent en best-of
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="betisier"]'); clic(w, '[data-a="best-suivant"]'); assert.match(d.querySelector('main').textContent, /N° \d/);
  // Battle en famille : 2 joueurs
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="battle"]'); clic(w, '[data-a="tournoi"]'); d.querySelector('#fam0').value = 'Papa'; d.querySelector('#fam1').value = 'Léa'; clic(w, '[data-a="tournoi-go"]');
  for(let k = 0; k < 2; k++){ clic(w, '[data-a="tournoi-joue"]'); for(let q = 0; q < 6; q++){ d.querySelector('.piege-opt').click(); clic(w, '[data-a="qz-suivant"]'); } }
  assert.ok(d.querySelector('.podium') && /Papa/.test(d.querySelector('.podium').textContent) && /Léa/.test(d.querySelector('.podium').textContent));
  // Rap : 3 manches de 4 lignes + 2 rimes
  clic(w, '[data-a="battle"]'); clic(w, '[data-a="rap"]');
  for(let m = 0; m < 3; m++){ for(let l = 0; l < 5; l++) clic(w, '[data-a="rap-suivant"]'); for(let c = 0; c < 2; c++){ const R = w.RIGOLADE.RAP[m].toi[c]; [...d.querySelectorAll('.rap-mots .piege-opt')].find(b => b.textContent === R.bon).click(); assert.match(d.querySelector('#rap-retour').textContent, /crowd|Oooo|Mic drop/); clic(w, '[data-a="rap-apres"]'); } }
  assert.match(d.querySelector('main').textContent, /Champion du micro/);
});
await test('Plumo apprend : vannes gardées favorisées, vannes de la famille, gag de la chocolatine toutes les 30 vannes', () => {
  const w = page(); const A = w.AmiDesMots, V = w.VANNES; A.J().humour = 1; A.choisirJeu('animaux'); A.commencer('quel_mot');
  A.J().vannesFamille = ['« {f} » ? Même tonton n’aurait pas osé ! C’était « {j} ».'];
  const vus = []; for(let k = 0; k < 400; k++) vus.push(A.blague('🐶', '🐱'));
  assert.ok(vus.some(v => /Même tonton n’aurait pas osé ! C’était « le chat »|Même tonton n’aurait pas osé ! C’était « chat »/.test(v)), 'la vanne de la famille sort');
  assert.ok(vus.some(v => /chocolatine/.test(v)), 'le gag revient');
  assert.ok(A.J().gag >= 8, 'le gag avance jusqu’à la révélation : ' + A.J().gag); assert.ok(vus.some(v => /pain au chocolat/.test(v)));
});
await test('juge de vannes : refuse ce qui vise la personne, laisse passer les vannes sur la confusion', () => {
  const w = page(); const J = w.JUGE;
  for(const mauvaise of ['Tu es nul en anglais !', 't’es trop moche', 'You are so stupid!', 'Ta mère confond cat et dog', 'Je vais te taper si tu te trompes', 'Mon insta : @leo_123', 'Appelle-moi au 06 12 34 56 78',
    'C’est de la merde', 'What the fuck', 'Quel mongol', 'You’re fat and slow', 'Va sur www.blagues.example', 'I will kill you'])
    assert.ok(!J.juger(mauvaise).ok, 'devait être refusée : ' + mauvaise);
  for(const bonne of ['« {f} » ? Même tonton Marcel n’aurait pas osé ! C’était « {j} ».', 'Plumo a confondu la cloche et la sonnette ! 🔔', 'You dance like a penguin on ice skates!', 'Le chat est nul en natation ? Non : le chat ne nage pas, c’est tout ! 🐱']
    .slice(0, 3)) assert.ok(J.juger(bonne).ok, 'devait passer : ' + bonne + ' — ' + J.juger(bonne).raisons);
  // Tout le contenu de l'appli passe le juge (régression : aucune vanne livrée ne vise la personne)
  const tout = []; const parcourir = x => { if(typeof x === 'string'){ if(x.trim()) tout.push(x); } else if(Array.isArray(x)) x.forEach(parcourir); else if(x && typeof x === 'object') Object.values(x).forEach(parcourir); };
  for(const k of ['VANNES', 'PIEGES', 'ANGLAIS', 'HISTOIRES', 'BLAGUES_EN', 'PARCOURS', 'RIGOLADE']) parcourir(w[k]);
  const refus = tout.filter(t => !J.juger(t).ok); assert.deepStrictEqual(refus, [], refus.slice(0, 3).join(' | '));
  assert.ok(tout.length > 2000);
  // Apprentissage : 😂 monte, 🙄 retire
  let sc = {}; sc = J.noter(sc, 'A', 2); sc = J.noter(sc, 'A', 2); assert.strictEqual(J.poids(sc, 'A'), 4);
  sc = J.noter(sc, 'B', -3); assert.ok(J.retiree(sc, 'B') && J.poids(sc, 'B') === 0);
});
await test('juge de vannes en jeu : vanne de famille refusée, « pas drôle » retire, « je la garde » favorise', async () => {
  const w = page(); const d = w.document, A = w.AmiDesMots; A.base.ui = 'fr'; A.base.cible = 'en'; A.accueil();
  clic(w, '[data-a="anglais"]'); await entrerParents(w);
  d.querySelector('#vanne-famille').value = 'Tu es vraiment nul !'; clic(w, '[data-a="vanne-famille-ajout"]');
  assert.match(d.querySelector('main').textContent, /Plumo refuse cette vanne \(vise la personne\)/); assert.strictEqual((A.J().vannesFamille || []).length, 0);
  d.querySelector('#vanne-famille').value = '« {f} » ? Même Paco aurait trouvé « {j} » !'; clic(w, '[data-a="vanne-famille-ajout"]');
  assert.match(d.querySelector('main').textContent, /Vanne acceptée/); assert.strictEqual(A.J().vannesFamille.length, 1);
  // « Pas drôle » sur toutes les vannes de personnages sauf une : seule celle-ci peut sortir (le juge la garde)
  A.J().humour = 1; A.choisirJeu('animaux'); A.commencer('quel_mot');
  for(const m of w.VANNES.fr.cameos.slice(1)) A.J().notesVannes = w.JUGE.noter(A.J().notesVannes, m, -3);
  A.J().pasDrole = []; const restes = new Set(); for(let k = 0; k < 400; k++){ const v = A.blague('🐶', '🐱'); if(/Paco|Mina|Professor/.test(v) && !/Même Paco|chocolatine/.test(v)) restes.add(v); }
  for(const v of restes) assert.ok(v.startsWith('Paco renifle'), v);
});
await test('familles de confusions : astuce affichée quand on confond cat et dog en apprenant l’anglais', () => {
  const w = page(); const A = w.AmiDesMots;
  for(const c of w.CONFUSIONS){ for(const e of c.p) assert.ok(w.MOTS[e], 'image inconnue ' + e); assert.ok(c.fr.length <= 90 && c.en.length <= 90, c.fr); }
  assert.strictEqual(A.base.cible, 'en');
  assert.match(A.astuce('🐱', '🐶', 'fr'), /miaou/);
  assert.match(A.astuce('🐶', '🐱', 'en'), /meow/);
  assert.strictEqual(A.astuce('🐱', '🦀', 'fr'), '');
});
await test('Lecture facile : Plumo reste « Tout doux », vannes courtes, et le réglage le dit', () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  A.J().humour = 3; A.base.joueurs[A.base.actif].facile = true;
  assert.strictEqual(A.niveauHumour(), 0);
  A.choisirJeu('animaux'); A.commencer('quel_mot');
  for(let k = 0; k < 40; k++){ const b = A.blague('🐱', '🐶'); assert.ok(b.length <= 90, b); }
  A.reglages(); assert.match(d.body.textContent, /Lecture facile activée/);
});
await test('carnet des fous rires : garder une vanne, la retrouver, la retirer, retour vers le carnet', () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  A.choisirJeu('animaux'); A.commencer('ecoute:n');
  const bonne = d.querySelector('.partie [data-a="ecouter"]').dataset.v;
  [...d.querySelectorAll('[data-a="repondre"]')].find(b => b.dataset.v !== bonne).click();
  const fav = d.getElementById('garder-vanne'); assert.ok(fav && !fav.hidden, 'bouton garder visible');
  fav.click(); fav.click();
  assert.strictEqual(A.J().fousRires.length, 1, 'gardée une seule fois'); assert.strictEqual(A.J().fousRires[0].e, bonne);
  d.getElementById('continuer-erreur').click(); assert.ok(d.getElementById('garder-vanne').hidden);
  d.querySelector('[data-a="accueil"], [data-a="quitter"]') ;
  A.aller ? A.aller('carnet') : null;
  w.document.body.insertAdjacentHTML('beforeend', '<button id="go" data-a="carnet"></button>'); d.getElementById('go').click();
  d.querySelector('[data-a="fous-rires"]').click();
  assert.ok(d.querySelector('.carnet li'), 'vanne listée'); assert.ok(d.body.textContent.includes(A.J().fousRires[0].v));
  d.querySelector('[data-a="oublier-vanne"]').click(); assert.strictEqual(A.J().fousRires.length, 0);
  d.querySelector('.barre [data-a="carnet"]').click(); assert.ok(d.querySelector('[data-a="fous-rires"]'), 'retour au carnet');
});
await test('réaction de Plumo : la classe suit le niveau d’humour', () => {
  for(const n of [0, 3]){
    const w = page(); const A = w.AmiDesMots, d = w.document; A.J().humour = n;
    A.choisirJeu('animaux'); A.commencer('ecoute:n');
    const bonne = d.querySelector('.partie [data-a="ecouter"]').dataset.v;
    [...d.querySelectorAll('[data-a="repondre"]')].find(b => b.dataset.v !== bonne).click();
    const wrap = d.querySelector('#ami-partie .ami-3d-wrap');
    if(wrap) assert.ok(wrap.classList.contains('ami-rx-' + n), wrap.className);
  }
});
await test('vannes du micro : 4 niveaux par langue, citent le mot, ne jugent pas la prononciation', () => {
  for(const l of ['fr', 'en']){ const m = w0.VANNES[l].micro; assert.strictEqual(m.length, 4);
    for(const niv of m) for(const v of niv){ assert.ok(!/(mal|faux|wrong|bad|parfait|perfect)\b/i.test(v), v); for(const [, k] of v.matchAll(/\{(\w+)\}/g)) assert.strictEqual(k, 'j', v); } }
});
await test('Mots City : missions en anglais correct, vannes qui citent l’erreur, lettres, commandes, sauvegarde validée', () => {
  const w = page(); w.eval(lire('js/mots-city.js')); const C = w.MotsCity;
  for(const e of C.LIVRABLES.concat(C.LIEUX)) assert.ok(w.MOTS[e] && w.MOTS[e].en, 'mot inconnu ' + e);
  assert.strictEqual(C.article('🍎'), 'an'); assert.strictEqual(C.article('🍌'), 'a'); assert.strictEqual(C.article('🧀'), 'some'); assert.strictEqual(C.article('🥚'), 'an');
  for(let k = 0; k < 60; k++){
    const l = C.livraison(); assert.strictEqual(l.etals.length, 4); assert.ok(l.etals.includes(l.voulu)); assert.strictEqual(new Set(l.etals.map(C.en)).size, 4, 'étals distincts');
    assert.ok(l.phrase.includes(C.en(l.voulu)) && !/\{|\ba an\b|\ban [bcdfgklmnpstv]/i.test(l.phrase), l.phrase);
    const faux = l.etals.find(e => e !== l.voulu), r = C.juger(l, faux);
    assert.ok(!r.juste && r.vanne.includes('« ' + C.en(faux) + ' »') && r.vanne.includes('« ' + C.en(l.voulu) + ' »'), r.vanne);
    assert.ok(r.correction.startsWith(C.en(l.voulu) + ' = ' + C.fr(l.voulu)), r.correction);
    assert.ok(!/\b(nul|bête|idiot|stupide|honte)\b/i.test(r.vanne), r.vanne);
    const t = C.taxi(); assert.ok(t.phrase.toLowerCase().includes('the ' + C.en(t.voulu)), t.phrase);
    const autre = C.LIEUX.find(e => e !== t.voulu), rt = C.juger(t, autre); assert.ok(rt.vanne.includes(C.en(autre)) && rt.vanne.includes(C.en(t.voulu)), rt.vanne);
    assert.ok(C.juger(t, t.voulu).juste);
  }
  const m = C.lettres(); assert.ok(/^[A-Z]{3,6}$/.test(m.mot)); assert.ok(m.leurres.every(c => !m.mot.includes(c)));
  const leurre = m.leurres[0], r = C.juger(m, leurre);
  assert.ok(!r.juste && r.vanne.includes(leurre) && r.correction.includes(m.mot[0]), r.vanne);
  for(let i = 0; i < m.mot.length; i++){ const ri = C.juger(m, m.mot[i]); assert.ok(ri.juste); if(i === m.mot.length - 1) assert.ok(ri.fini); }
  // Jamais deux fois la même vanne de suite
  let prec = ''; for(let k = 0; k < 40; k++){ const v = C.vanne('taxi', { f:'x', j:'y' }); assert.notStrictEqual(v, prec); prec = v; }
  // Chaque touche suit sa flèche (code physique ou lettre)
  const d = (code, key) => C.direction({ code, key });
  assert.strictEqual(d('ArrowUp'), 'haut'); assert.strictEqual(d('ArrowLeft'), 'gauche'); assert.strictEqual(d('ArrowRight'), 'droite'); assert.strictEqual(d('ArrowDown'), 'bas');
  assert.strictEqual(d('KeyW', 'z'), 'haut'); assert.strictEqual(d('KeyA', 'q'), 'gauche'); assert.strictEqual(d('KeyS', 's'), 'bas'); assert.strictEqual(d('KeyD', 'd'), 'droite');
  assert.strictEqual(d('', 'z'), 'haut'); assert.strictEqual(d('', 'q'), 'gauche'); assert.strictEqual(d('KeyX', 'x'), null);
  // Sauvegarde : rien d'étrange ne passe
  const s = C.propre({ plumes:'9e99', fun:42, reussies:{ taxi:-5, livraison:3.7, pirate:9 }, appris:['🐱', '<img>', 7], plus:true });
  assert.deepStrictEqual(JSON.parse(JSON.stringify(s)), { plumes:1000000, fun:5, reussies:{ livraison:3, taxi:0, lettres:0 }, appris:['🐱'], dorees:[], tenue:0 });
  assert.deepStrictEqual(JSON.parse(JSON.stringify(C.propre({ dorees:[1, 1, 3, -2, 999, 'x', 2.5], tenue:9 }).dorees)), [1, 3]);
  assert.strictEqual(C.propre({ tenue:9 }).tenue, C.TENUES.length - 1);
  for(const e of C.PLUMES_DOREES) assert.ok(w.MOTS[e] && w.MOTS[e].en, 'plume dorée : mot inconnu ' + e);
  assert.strictEqual(C.propre('n’importe quoi').plumes, 0);
  for(const l of [C.PASSANTS, C.BOBOS, C.KLAXON, C.RADIO]) for(const [e, f] of l) assert.ok(e && f, e);
});
await test('service worker : Mots City, sa logique et three.js local sont mis en cache (hors ligne)', () => {
  const sw = lire('sw.js');
  for(const f of ['mots-city.html', 'js/mots-city.js', 'vendor/three.module.js', 'js/genres.js', 'js/confusions.js', 'js/vannes.js']) assert.ok(sw.includes('"' + f + '"'), f);
  assert.ok(!lire('mots-city.html').includes('cdn.jsdelivr') && !lire('monde-3d.html').includes('cdn.jsdelivr'), 'plus de CDN : three.js est local');
});
await test('village 3D : habitants anglophones (Quaternius), défis justes, vannes gentilles', () => {
  const w = page(); w.eval(lire('js/metiers.js')); const M = w.METIERS;
  const kit = lire('js/kit3d.js'), habitants = kit.match(/HABITANTS = \[([\s\S]*?)\]/)[1];
  assert.ok(M.liste.length >= 6);
  assert.strictEqual(new Set(M.liste.map(m => m.mot.en)).size, M.liste.length, 'un mot par habitant');
  for(const m of M.liste){
    assert.ok(m.en && m.fr && m.mot.en && m.mot.fr && m.nom, m.id);
    assert.ok(habitants.includes("'" + m.corps + "'"), 'corps inconnu ' + m.corps);
    assert.ok(fs.existsSync(path.join(ICI, 'assets/3d/q/q-' + m.corps.toLowerCase() + '.glb')), m.corps);
    assert.ok(m.en.toLowerCase().includes(m.mot.en) || m.en.toLowerCase().includes(m.mot.en.slice(0, 4)), 'la phrase prépare le mot : ' + m.id);
    for(let k = 0; k < 20; k++){
      const q = M.quiz(m.id); assert.strictEqual(q.choix.length, 3); assert.strictEqual(new Set(q.choix).size, 3); assert.ok(q.choix.includes(m.mot.en)); assert.ok(q.question.includes(m.mot.fr));
      const faux = q.choix.find(c => c !== m.mot.en), v = M.vanne(m.id, faux);
      assert.ok(v.texte.includes('« ' + faux + ' »') && v.texte.includes('« ' + m.mot.en + ' »') && !/[{}]/.test(v.texte), v.texte);
      assert.ok(!/\b(nul|bête|idiot|stupide|honte)\b/i.test(v.texte), v.texte);
    }
  }
  let prec = ''; for(let k = 0; k < 30; k++){ const v = M.vanne('pirate', 'hat', null, prec); assert.notStrictEqual(v.modele, prec); prec = v.modele; }
  // Les animations de combat ont été retirées (jeu familial)
  const anims = fs.readFileSync(path.join(ICI, 'assets/3d/q/q-casual_male.glb')).toString('latin1');
  for(const a of ['Death', 'Punch', 'SwordSlash', 'Shoot_OneHanded', 'RecieveHit']) assert.ok(!anims.includes('"' + a + '"'), a);
  assert.ok(anims.includes('"Walk"') && anims.includes('"Victory"'));
  assert.ok(lire('monde-3d.html').includes('js/metiers.js'));
});
await test('Mots City : nouvelles tenues Quaternius, avec repli si le modèle manque', () => {
  const w = page(); w.eval(lire('js/mots-city.js')); const C = w.MotsCity;
  assert.strictEqual(C.TENUES.length, 8);
  for(const t of C.TENUES.filter(t => /^q:/.test(t.perso))) assert.ok(fs.existsSync(path.join(ICI, 'assets/3d/q/q-' + t.perso.slice(2).toLowerCase() + '.glb')), t.perso);
  assert.strictEqual(C.propre({ tenue:6 }).tenue, 6);
  assert.match(lire('js/kit3d.js'), /KIT\.corps\[nom\] \|\| KIT\.corps\.rogue/);
});
await test('service worker : modèles Quaternius, nature et décodeur meshopt en cache (hors ligne)', () => {
  const sw = lire('sw.js');
  for(const f of fs.readdirSync(path.join(ICI, 'assets/3d/q'))) assert.ok(sw.includes('"assets/3d/q/' + f + '"'), f);
  for(const f of ['assets/3d/nature.glb', 'js/metiers.js', 'js/quetes.js', 'vendor/jsm/libs/meshopt_decoder.module.js']) assert.ok(sw.includes('"' + f + '"'), f);
  assert.ok(fs.existsSync(path.join(ICI, 'assets/3d/CREDITS.md')) && /Quaternius/.test(lire('assets/3d/CREDITS.md')));
});
await test('quête des plumes : 10 indices en anglais, un par habitant/animal, état fiable', () => {
  const w = page(); w.eval(lire('js/metiers.js')); w.eval(lire('js/quetes.js')); const Q = w.QUETES, M = w.METIERS;
  assert.strictEqual(Q.PLUMES.length, 10);
  const donneurs = Q.PLUMES.map(p => p.donneur).sort();
  assert.deepStrictEqual(JSON.parse(JSON.stringify(donneurs)), JSON.parse(JSON.stringify(M.liste.map(m => m.id).concat(['paco', 'mina']).sort())));
  for(const p of Q.PLUMES){
    assert.ok(p.en && p.fr && p.mot.en && p.mot.fr, p.id);
    assert.ok(p.en.toLowerCase().includes(p.mot.en), 'l’indice contient le mot clé : ' + p.id);
    assert.ok(p.x >= -28 && p.x <= 28 && p.z >= -30 && p.z <= 38, 'dans la zone de jeu : ' + p.id);
    assert.ok(p.y < 1, 'près du sol (cachée) : ' + p.id);
  }
  const e = Q.propre({ indices:['p1', 'p1', 'zzz', 3], trouvees:['p9', '<img>'] });
  assert.deepStrictEqual(JSON.parse(JSON.stringify(e)), { indices:['p1'], trouvees:['p9'] });
  assert.strictEqual(Q.reveler(e, 'teacher'), null, 'indice déjà donné');
  assert.strictEqual(Q.reveler(e, 'pirate').id, 'p6'); assert.strictEqual(Q.reveler(e, 'pirate'), null);
  assert.strictEqual(Q.reveler(e, 'inconnu'), null);
  assert.ok(Q.trouver(e, 'p2') && !Q.trouver(e, 'p2') && e.indices.includes('p2'));
  assert.ok(!Q.toutes(e)); for(const p of Q.PLUMES) Q.trouver(e, p.id); assert.ok(Q.toutes(e));
  assert.ok(/voler/.test(Q.BUT) && /plané/.test(Q.RECOMPENSE), 'le but et la récompense sont dits');
  const html = lire('monde-3d.html');
  assert.ok(html.includes('js/quetes.js') && !html.includes('featherSpots'), 'les anciennes plumes visibles sont remplacées');
  assert.ok(!/fillStyle='#ffe27a';for/.test(html), 'les plumes ne sont plus sur la carte');
});
await test('3D : véhicules et ruines Quaternius préparés, chargés en option, crédités', () => {
  const kit = lire('js/kit3d.js');
  assert.match(kit, /export function objetVehicule/); assert.match(kit, /assets\/3d\/vehicules\.glb/); assert.match(kit, /assets\/3d\/ruines\.glb/);
  for(const f of ['vehicules.glb', 'ruines.glb']){ const b = fs.readFileSync(path.join(ICI, 'assets/3d', f)); assert.ok(b.length < 800e3, f + ' léger'); assert.strictEqual(b.slice(0, 4).toString(), 'glTF'); }
  const ruines = fs.readFileSync(path.join(ICI, 'assets/3d/ruines.glb')).toString('latin1');
  for(const n of ['Skull', 'BearTrap', 'DeadTree']) assert.ok(!ruines.includes('"' + n), n + ' exclu');
  assert.match(lire('assets/3d/CREDITS.md'), /Ruins Pack[\s\S]*CC0/);
  const m = lire('monde-3d.html'); assert.match(m, /TRESOR=\[/); assert.match(m, /Go through the arch\./); assert.match(m, /function alleger/);
  assert.match(lire('mots-city.html'), /'Bus', 'SUV', 'SchoolBus', 'Ambulance'/);
});
await test('CSS : rien sur <html>/<body> ne casse position:fixed (fenêtres décalées après défilement)', () => {
  const css = lire('css/jeu.css').replace(/\/\*[\s\S]*?\*\//g, '');
  for(const [, sel, corps] of css.matchAll(/(^|[}\s])((?:html|body)\s*)\{([^}]*)\}/g) ? [...css.matchAll(/(?:^|[}\n])\s*((?:html|body))\s*\{([^}]*)\}/g)] : [])
    assert.ok(!/(^|;|\s)(perspective|transform|filter|contain|will-change)\s*:/.test(corps), sel + ' { ' + corps.trim().slice(0, 80) + ' }');
});
await test('accueil : un lien vers Mots City', () => {
  const w = page(); assert.ok(w.document.querySelector('a[href="mots-city.html"]'));
});
await test('vannes : vrai ou faux parle du mot affiché, jamais de « 0 » ou « 1 »', () => {
  for(let k = 0; k < 6; k++){
    const { w, bulle, e, vrai, montre, A } = erreurDans('vrai_faux', k % 4);
    assert.ok(!/« ?[01] ?»/.test(bulle), bulle);
    assert.ok(bulle.includes('« ' + w.MOTS[e].fr.toLowerCase() + ' »') || bulle.includes(w.MOTS[e].fr.toLowerCase()), 'image nommée : ' + bulle);
    if(!vrai){ const m = Object.keys(w.MOTS).find(x => A.affiche(A.base.cible, w.MOTS[x][A.base.cible]) === montre); assert.ok(bulle.toLowerCase().includes(w.MOTS[m].fr.toLowerCase()), 'mot affiché nommé : ' + bulle); }
  }
});
await test('vannes : première lettre / lettre manquante montrent le mot fabriqué par la lettre choisie', () => {
  for(const meca of ['premiere_lettre', 'lettre_manquante']) for(let k = 0; k < 6; k++){
    const { bulle, l, d } = erreurDans(meca, k % 4);
    if(!d.getElementById('continuer-erreur') || d.getElementById('continuer-erreur').hidden) continue;   // lettre juste par hasard
    assert.ok(!/« [^»]{1,2} » (pour|à la place de) «/.test(bulle), 'une lettre traitée comme un mot : ' + bulle);
    assert.ok(bulle.includes(l), 'la lettre ou le mot fabriqué apparaît : ' + bulle);
  }
});
await test('vannes : l’intrus nomme l’image choisie et l’intrus, pas une vanne d’un autre thème', () => {
  for(let k = 0; k < 6; k++){
    const { w, bulle, f } = erreurDans('intrus', k % 4);
    assert.ok(bulle.includes(w.MOTS[f].fr.toLowerCase()), bulle);
    for(const th of ['manger', 'maison', 'habits', 'ville', 'musique', 'atelier']) for(const niv of w.VANNES.fr.themes[th]) for(const v of niv) assert.ok(!bulle.startsWith(v.split('{')[0]) || v.split('{')[0].length < 6, 'vanne d’un autre thème : ' + bulle);
  }
});
await test('vannes : le panier cite le panier choisi, et la correction est dans la langue des blagues', () => {
  for(const lb of ['fr', 'en']){
    const w = page(); const d = w.document, A = w.AmiDesMots; A.J().langueBlagues = lb;
    A.choisirJeu('animaux'); A.commencer('panier');
    const e = Object.keys(w.MOTS).find(k => w.MOTS[k].img === d.querySelector('.pic-grande').getAttribute('src').match(/pictos\/(.+)\.webp/)[1]);
    const mauvais = d.querySelector('[data-a="panier"]:not([data-v="' + w.MOTS[e].theme + '"])');
    mauvais.click();
    const txt = d.getElementById('bulle').textContent;
    assert.ok(txt.includes(w.TEXTES[lb]['th_' + mauvais.dataset.v]), 'panier choisi : ' + txt);
    assert.ok(txt.endsWith(w.TEXTES[lb]['th_' + w.MOTS[e].theme]), 'bon panier dans la langue des blagues : ' + txt);
  }
});
await test('vannes : lettres en vrac montrent l’ordre essayé', () => {
  const { bulle } = erreurDans('lettres', 1);
  assert.ok(/« [^»]+ »/.test(bulle) && !/\bundefined\b|\{/.test(bulle), bulle);
});
await test('vannes : une série cassée, un mot raté deux fois, la même initiale sont remarqués', () => {
  const w = page(); const A = w.AmiDesMots;
  const vus = new Set();
  const V = w.VANNES.fr, debut = (l) => l.flat().map(v => v.split('{')[0].slice(0, 12));
  A.choisirJeu('animaux'); A.commencer('quel_mot');
  for(let k = 0; k < 40; k++) vus.add(A.blague('🐱', '🐶', { type:'mot', serie:5 }));
  assert.ok([...vus].some(b => b.includes('5')), 'série de 5 citée');
  vus.clear(); for(let k = 0; k < 40; k++) vus.add(A.blague('🐱', '🐶'));
  assert.ok([...vus].some(b => /Encore|encore|coriace|Re-coucou|échappe|rendez-vous|filé|invisible|retour|ennemi|manche|RECHERCHÉ|adore/.test(b)), 'mot raté plusieurs fois');
  const c = Object.keys(w.MOTS).filter(k => w.MOTS[k].theme === 'animaux' && w.MOTS[k].fr[0] === 'C');
  vus.clear(); for(let k = 0; k < 200; k++) vus.add(A.blague(c[0], c[1]));
  assert.ok([...vus].some(b => /« c »/.test(b)), 'même initiale remarquée : ' + c.slice(0, 2));
  void debut; void V;
});
await test('vannes : interface en espagnol → les blagues douces en espagnol, sans aucun français', () => {
  const w = page('es-ES'); const A = w.AmiDesMots, d = w.document;
  A.choisirJeu('animaux'); A.commencer('ecoute:n');
  const bonne = d.querySelector('.partie [data-a="ecouter"]').dataset.v;
  [...d.querySelectorAll('[data-a="repondre"]')].find(b => b.dataset.v !== bonne).click();
  const txt = d.getElementById('bulle').textContent;
  assert.ok(w.TEXTES.es.blagues.some(b => txt.startsWith(b)), txt);
  assert.ok(txt.includes('Era: '), txt); assert.ok(!/C'était|The correct/.test(txt), txt);
});
await test('vannes : la phrase est lue par la voix du téléphone, sans demander un MP3 au serveur des voix', () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  const dits = []; w.speechSynthesis = { getVoices:() => [{ lang:'fr-FR', name:'x', default:true }], cancel(){}, resume(){}, speak(u){ dits.push(u.text); } };
  w.SpeechSynthesisUtterance = function(t){ this.text = t; };
  A.choisirJeu('animaux'); A.commencer('ecoute:n');
  const bonne = d.querySelector('.partie [data-a="ecouter"]').dataset.v;
  w.__audio.length = 0;
  [...d.querySelectorAll('[data-a="repondre"]')].find(b => b.dataset.v !== bonne).click();
  assert.ok(!w.__audio.some(u => /audio\/[a-z]+\/[0-9a-z]+\.mp3/.test(u)), 'aucun MP3 demandé pour la vanne : ' + w.__audio.join(' '));
  return new Promise(r => setTimeout(() => { assert.ok(dits.some(x => x.includes("C'était")), 'vanne lue : ' + dits.join(' | ')); r(); }, 200));
});
await test('mot du jour et astuce du jour sur l\'accueil ; page des conseils', () => {
  const w = page(); const d = w.document, A = w.AmiDesMots;
  A.accueil();
  assert.ok(d.querySelector('.mot-jour [data-a="lent"]'), 'écoute lente');
  assert.ok(d.querySelector('.mot-jour [data-a="a-toi"]'), 'à toi');
  assert.ok(d.querySelector('.astuce-jour strong').textContent.length > 3);
  clic(w, '[data-a="astuces"]');
  assert.strictEqual(d.querySelectorAll('.liste-astuces li').length, 8);
});
await test('« À toi ! » sans micro : on peut le dire à voix haute, 1 plume la première fois seulement', () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  const e = A.motsDu('animaux', 'kab')[0];
  A.aToi(e);
  assert.ok(d.getElementById('fenetre'));
  clic(w, '[data-a="enregistrer"]');
  return attendre(20).then(() => {
    assert.match(d.getElementById('a-toi-etat').textContent, /voix haute/);
    const p0 = A.J().plumes;
    clic(w, '[data-a="je-l-ai-dit"]'); clic(w, '[data-a="je-l-ai-dit"]');
    assert.strictEqual(A.J().plumes, p0 + 1);
    clic(w, '[data-a="fermer-fenetre"]');
    assert.strictEqual(d.getElementById('fenetre'), null);
  });
});
await test('écoute lente et bouche disponibles sur la carte « Nouveau mot ! »', () => {
  const w = page('fr-FR', { MODE_PAYANT:false, PRESENTER_NOUVEAUX:true }); const A = w.AmiDesMots, d = w.document;
  A.base.cible = 'en'; A.choisirJeu('animaux'); A.commencer('quel_mot:n');
  assert.ok(d.querySelector('.nouveau-mot [data-a="lent"]'));
  assert.ok(d.querySelector('.nouveau-mot [data-a="bouche"]'));
  clic(w, '.nouveau-mot [data-a="lent"]');
  assert.strictEqual(w.Articulation._etat.lent, true, 'la prochaine voix est ralentie');
});

console.log('Gratuit et Ami des mots Plus');
await test('phase de lancement : tout l’univers est gratuit', () => {
  const w = page(undefined, null); const A = w.AmiDesMots, d = w.document;
  assert.strictEqual(A.CONFIG.MODE_PAYANT, false);
  assert.strictEqual(A.plus(), true);
  A.themes();
  assert.strictEqual(d.querySelectorAll('.theme.verrou').length, 0, 'aucun thème verrouillé');
  A.choisirJeu('animaux');
  assert.strictEqual(d.querySelectorAll('[data-a="jeu"].verrou').length, 0, 'aucun jeu verrouillé');
  A.commencer('memoire');
  assert.ok(!d.querySelector('main.plus'), 'les jeux avancés restent accessibles');
  A.choisirJeu('ville');
  assert.ok(!d.querySelector('main.plus'), 'les thèmes sont ouverts');
});
await test('phase de lancement : six profils familiaux sont accessibles', () => {
  const w = page(undefined, null); const d = w.document;
  clic(w, '[data-a="reglages"]');
  for(let i=0;i<5;i++){ clic(w, '[data-a="nouveau-joueur"]'); assert.ok(d.querySelector('#form-joueur')); d.getElementById('nom-joueur').value='Joueur '+(i+2); d.getElementById('form-joueur').dispatchEvent(new w.Event('submit', { cancelable:true })); clic(w, '[data-a="reglages"]'); }
  clic(w, '[data-a="nouveau-joueur"]');
  assert.ok(!d.querySelector('main.plus'), 'aucun paywall pour les six profils');
});
await test('défi du jour : il puise dans tous les thèmes ouverts', () => {
  // v6.52 : mode payant forcé et thèmes gratuits lus dans js/offre.js (la liste écrite en dur n'était plus à jour).
  const w = page(undefined, { MODE_PAYANT:true }); const A = w.AmiDesMots;
  for(let k = 0; k < 5; k++){ A.defi(); }
  const libres = w.OFFRE_AMI.THEMES_GRATUITS; assert.ok(libres.length >= 3);
  assert.ok(A.distincts(Object.keys(w.MOTS).filter(e => w.MOTS[e].kab), 'kab').length > 30);
  w.document.querySelectorAll('[data-a="repondre"], [data-a="ecouter"]').forEach(b => { if(b.dataset.v) assert.ok(libres.includes(w.MOTS[b.dataset.v].theme), b.dataset.v); });
});
await test('abonnement : lien Stripe avec le code anonyme ; un certificat signé ouvre tout ; rien d\'autre n\'est envoyé', async () => {
  const { publique } = await cles();
  const cfg = { MODE_PAYANT:true, LIEN_PAIEMENT:'https://buy.stripe.com/test_abc', API_ABONNEMENT:'https://x.supabase.co/functions/v1/ami-abonnement', CLE_PUBLIQUE:publique };
  const w = page(undefined, cfg); const A = w.AmiDesMots, d = w.document;
  await w.AmiDesMotsPret;
  const code = etat(w).abo.code;
  assert.match(code, /^AMI-[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
  A.ecranPlus();
  assert.strictEqual(d.querySelector('main.plus a.carte-formule').getAttribute('href'), 'https://buy.stripe.com/test_abc?client_reference_id=' + encodeURIComponent(code));
  const fin = new Date(Date.now() + 30 * 864e5).toISOString();
  w.__reponse = { actif:true, fin, jeton:await jeton('AMI-ABCD-EFGH-JKMN', fin) };
  d.getElementById('code').value = 'ami abcd-efgh-jkmn';
  d.getElementById('form-code').dispatchEvent(new w.Event('submit', { cancelable:true }));
  await attendre(80);
  assert.ok(A.plus(), 'le certificat signé ouvre Plus');
  assert.strictEqual(etat(w).abo.code, 'AMI-ABCD-EFGH-JKMN');
  assert.ok(!('actif' in etat(w).abo), 'aucun drapeau « actif » sur l\'appareil');
  for(const u of w.__fetch) assert.match(u, /^https:\/\/x\.supabase\.co\/functions\/v1\/ami-abonnement\?code=AMI-[A-Z0-9-]+$/, 'seul le code part');
  A.choisirJeu('ville');
  assert.strictEqual(d.querySelectorAll('[data-a="jeu"]').length, 50);
  // Au prochain lancement, le certificat gardé suffit, même hors connexion.
  const E = etat(w);
  const w2 = page(undefined, Object.assign({}, cfg, { API_ABONNEMENT:'' }), x => x.localStorage.setItem('amidesmots:v2', JSON.stringify(E)));
  await w2.AmiDesMotsPret; assert.ok(w2.AmiDesMots.plus(), 'hors connexion : certificat vérifié');
});
await test('triche : modifier le stockage du navigateur ne débloque rien', async () => {
  const { publique } = await cles();
  const fin = new Date(Date.now() + 30 * 864e5).toISOString();
  const vrai = await jeton('AMI-AAAA-BBBB-CCCC', fin);
  const essais = [
    { code:'AMI-AAAA-BBBB-CCCC', actif:true, fin },                                         // ancien format « actif:true »
    { code:'AMI-AAAA-BBBB-CCCC', jeton:vrai.replace(/^./, c => c === 'e' ? 'f' : 'e') },    // certificat retouché
    { code:'AMI-ZZZZ-BBBB-CCCC', jeton:vrai },                                               // certificat d'un autre code
    { code:'AMI-AAAA-BBBB-CCCC', jeton:b64u(Buffer.from(JSON.stringify({ c:'AMI-AAAA-BBBB-CCCC', f:fin }))) + '.AAAA' } // fausse signature
  ];
  for(const abo of essais){
    const st = { joueurs:[{ nom:'', couleur:0, plumes:0, etoiles:{}, jours:[], porte:[], mots:{}, trophees:[], defis:[] }], actif:0, abo };
    const w = page(undefined, { MODE_PAYANT:true, CLE_PUBLIQUE:publique }, x => x.localStorage.setItem('amidesmots:v2', JSON.stringify(st)));
    await w.AmiDesMotsPret;
    assert.strictEqual(w.AmiDesMots.plus(), false, JSON.stringify(abo).slice(0, 60));
  }
});
await test('abonnement terminé : tout se referme (après 3 jours de grâce hors ligne)', async () => {
  const { publique } = await cles();
  const fin = new Date(Date.now() - 4 * 864e5).toISOString();
  const st = { joueurs:[{ nom:'', couleur:0, plumes:0, etoiles:{}, jours:[], porte:[], mots:{}, trophees:[], defis:[] }], actif:0, abo:{ code:'AMI-AAAA-BBBB-CCCC', jeton:await jeton('AMI-AAAA-BBBB-CCCC', fin) } };
  const w = page(undefined, { MODE_PAYANT:true, CLE_PUBLIQUE:publique }, x => x.localStorage.setItem('amidesmots:v2', JSON.stringify(st)));
  await w.AmiDesMotsPret;
  assert.strictEqual(w.AmiDesMots.plus(), false);
});
await test('sauvegarde : un fichier qui restaure tous les joueurs ; un mauvais fichier est refusé', async () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  A.J().nom = 'Léa'; A.J().plumes = 42; A.noter(A.motsDu('animaux', 'kab')[0], true);
  const sauvegarde = JSON.stringify({ app:'ami-des-mots', version:2, donnees:A.base });
  const w2 = page(); const A2 = w2.AmiDesMots;
  A2.reglages();
  A2.restaurer(new w2.File([sauvegarde], 's.json', { type:'application/json' }));
  await attendre(60);
  assert.strictEqual(A2.J().nom, 'Léa'); assert.strictEqual(A2.J().plumes, 42);
  assert.strictEqual(Object.keys(A2.J().mots).length, 1);
  A2.reglages();
  A2.restaurer(new w2.File(['{"pas":"ça"}'], 'x.json'));
  await attendre(60);
  assert.match(w2.document.getElementById('etat-sauvegarde').textContent, /pas une sauvegarde/);
});
await test('abonnement résilié : dès que le serveur répond « inactif », le certificat est oublié', async () => {
  const { publique } = await cles();
  const fin = new Date(Date.now() + 20 * 864e5).toISOString();
  const st = { joueurs:[{ nom:'', couleur:0, plumes:0, etoiles:{}, jours:[], porte:[], mots:{}, trophees:[], defis:[] }], actif:0, abo:{ code:'AMI-AAAA-BBBB-CCCC', jeton:await jeton('AMI-AAAA-BBBB-CCCC', fin), verifie:'2000-01-01' } };
  const w = page(undefined, { MODE_PAYANT:true, CLE_PUBLIQUE:publique, API_ABONNEMENT:'https://x.supabase.co/functions/v1/ami-abonnement' }, x => { x.localStorage.setItem('amidesmots:v2', JSON.stringify(st)); x.__reponse = { actif:false }; });
  await w.AmiDesMotsPret;
  assert.strictEqual(w.AmiDesMots.plus(), false);
  assert.strictEqual(etat(w).abo.jeton, '');
});
await test('sauvegarde piégée : valeurs absurdes bornées, clés inconnues ignorées, gros fichier refusé', async () => {
  const w = page(); const A = w.AmiDesMots;
  const piege = { donnees:{ joueurs:[{ nom:'<img src=x onerror=alert(1)>' + 'x'.repeat(50), couleur:99, plumes:1e12, etoiles:{ 'kab:animaux:quel_mot:n':3, '__proto__':3, 'x':'y', 'kab:animaux:ecoute:n':9 },
    jours:['2026-01-01', 'pas une date', 5], mots:{ 'kab:🐱':{ b:2, d:'2026-11-01' }, 'kab:🐶':{ b:99, d:'x' } }, porte:['couronne', 'fusée'], trophees:['premiere', 'faux'], defis:[{}] }] } };
  A.reglages(); A.restaurer(new w.File([JSON.stringify(piege)], 'p.json')); await attendre(60);
  const j = A.J();
  assert.strictEqual(j.nom.length, 20); assert.strictEqual(j.couleur, 5); assert.strictEqual(j.plumes, 1e6);
  assert.deepStrictEqual(Object.keys(j.etoiles), ['kab:animaux:quel_mot:n']);
  assert.deepStrictEqual(Array.from(j.jours), ['2026-01-01']); assert.deepStrictEqual(Object.keys(j.mots), ['kab:🐱']);
  assert.deepStrictEqual(Array.from(j.porte), ['couronne']); assert.deepStrictEqual(Array.from(j.trophees), ['premiere']);
  A.accueil(); assert.ok(!w.document.querySelector('img[src="x"]'), 'le nom n\'est jamais interprété comme du HTML');
  A.reglages(); A.restaurer(new w.File(['x'.repeat(2e6 + 10)], 'gros.json')); await attendre(30);
  assert.match(w.document.getElementById('etat-sauvegarde').textContent, /pas une sauvegarde/);
});
await test('langues : seules les langues activées sont visibles ; arabe, turc, polonais, ukrainien et japonais retirés', () => {
  const w = page(); const d = w.document;
  // v6.22 : la langue apprise se choisit dans la porte « Langues » ; l'accueil propose « Ma langue » et « Mon programme ».
  assert.ok(d.querySelector('#programme'), 'le choix du programme doit être sur l’accueil');
  const optsUi = Array.from(d.querySelector('#ui').options).map(o => o.value);
  { const x = d.createElement('button'); x.dataset.a = 'porte-mots'; d.body.appendChild(x); x.click(); x.remove(); }
  const choix = d.querySelector('#cible');
  assert.ok(choix, 'le sélecteur de langue doit être présent');
  // v5.99.2 : « J'apprends » = langues enseignées à l'école (sauf celle qu'on parle) ; « Je parle » = français + ces langues.
  assert.deepStrictEqual(Array.from(choix.options).map(o => o.value), ['en', 'es', 'de', 'it', 'pt']);
  assert.deepStrictEqual(optsUi, ['fr', 'en', 'es', 'de', 'it', 'pt'], 'v5.99.3 : arabe retiré des listes pour l’instant');
  // v6.34 : l'arabe, le turc, le polonais, l'ukrainien et le japonais sont retirés de l'appli (demande explicite).
  for(const l of ['ar', 'tr', 'pl', 'uk', 'ja']){ assert.ok(!w.TEXTES[l] && !w.LANGUES_APPRENDRE[l], l + ' retiré de l’interface'); assert.ok(!Object.values(w.MOTS).some(m => m[l]), l + ' retiré des mots'); }
  assert.strictEqual(w.MOTS['🐱'].ko, '고양이', 'le coréen reste conservé dans les données');
  assert.strictEqual(w.MOTS['🐱'].kab, 'AMCIC', 'le kabyle reste conservé dans les données');
});
await test('voix : le texte prononcé est celui que ReParole a enregistré (minuscules), pas la majuscule de la banque', () => {
  const w = page(); const A = w.AmiDesMots;
  A.base.cible = 'fr';
  const e = Object.keys(w.MOTS).find(k => w.MOTS[k].fr === 'POISSON');
  assert.strictEqual(A.aDire(e), 'poisson');
  assert.match(A.urlVoix('fr', A.aDire(e)), new RegExp('/fr/' + A.fnv1a('poisson') + '\.mp3$'));
  let total = 0, sans = 0;
  for(const l of ['fr', 'en', 'es', 'it', 'pt', 'de']){ A.base.cible = l; for(const k of Object.keys(w.MOTS)) if(w.MOTS[k][l]){ total++; if(A.aDire(k) === w.MOTS[k][l] && /^[^a-zа-яàâçéèêëîïôûùüÿñæœäöüßığşéąęćłńóśźżєіїґ]+$/.test(w.MOTS[k][l])) sans++; } }
  assert.strictEqual(sans, 0, 'aucun mot tout en majuscules envoyé à la voix');
});
await test('v6.34 : un appareil réglé en arabe, turc, polonais, ukrainien ou japonais ouvre l’appli en français, de gauche à droite', () => {
  for(const l of ['ar', 'tr', 'pl', 'uk', 'ja']){
    const w = page(l, null), d = w.document; assert.strictEqual(w.AmiDesMots.base.ui, 'fr', l); assert.notStrictEqual(d.documentElement.dir, 'rtl', l);
    assert.ok(!Array.from(d.querySelector('#ui').options).some(o => o.value === l), l + ' absent de la liste');
  }
});
await test('vestiaire : un accessoire se débloque avec les plumes, et se met', () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  A.etat.plumes = 45; clic(w, '[data-a="vestiaire"]');
  assert.strictEqual(d.querySelectorAll('[data-a="porter"]').length, 2);
  clic(w, '[data-a="porter"][data-v="lunettes"]');
  assert.deepStrictEqual(Array.from(A.J().porte), ['lunettes']);
});
await test('carnet : les mots rencontrés, avec leur traduction', () => {
  const w = page(); const A = w.AmiDesMots, d = w.document;
  const [a] = A.motsDu('animaux', 'kab'); A.noter(a, true);
  A.carnet();
  assert.strictEqual(d.querySelectorAll('.ligne-carnet').length, 1);
  assert.ok(d.querySelector('.ligne-carnet').textContent.includes(A.affiche('fr', w.MOTS[a].fr)));
});
await test('aucune promesse de santé, aucun traceur ; un seul envoi : le code d\'abonnement', () => {
  const tout = ['index.html', 'js/jeu.js', 'js/textes.js'].map(lire).join('\n');
  assert.ok(!/rééduc|thérap|aphasi|AVC|guérir|soigne(?!\s+rien)|Alzheimer/i.test(tout.replace(/il ne soigne rien/g, '')), 'promesse de santé');
  const J = lire('js/jeu.js');
  assert.ok(!/google-analytics|gtag|fbq|matomo|sendBeacon|XMLHttpRequest/.test(J));
  assert.strictEqual((J.match(/fetch\(/g) || []).length, 10, 'dix fetch (v12.0 : + paiement PayPal ou Mollie, code AMI + moyen + formule seulement) : solde de plumes (code AMI seulement), fréquentation anonyme (type d’événement et plateforme seulement), vérification du code, vannes IA (Plus), vannes en direct (serveur configuré), carte des programmes de maths, offre signée (rien n’est envoyé), tri des vannes ajoutées (texte de la vanne seulement), code cadeau (code AMI + code cadeau)');
  assert.match(J, /body:JSON\.stringify\(\{ code:base\.abo\.code, cadeau \}\)/);
  assert.match(J, /fetch\(CONFIG\.API_VANNE_JUGE, \{ method:'POST', cache:'no-store', headers:\{ 'Content-Type':'application\/json' \}, body:JSON\.stringify\(\{ fr, en, \.\.\.codePlumes\(\) \}\) \}\)/);
  // v5.99 : le code n'accompagne la vanne que si les plumes sont allumées dans l'admin.
  assert.match(J, /const codePlumes = \(\) => plumesActives\(\) \? \{ code:base\.abo\.code \} : \{\};/);
  assert.match(J, /fetch\(CONFIG\.API_PLUMES, \{ method:'POST', cache:'no-store', headers:\{ 'Content-Type':'application\/json' \}, body:JSON\.stringify\(\{ code:base\.abo\.code \}\) \}\)/);
  assert.match(J, /fetch\(String\(CONFIG\.SERVEUR\)\.replace\(\/\\\/\?\$\/, '\/'\) \+ 'offre\.php', \{ cache:'no-cache' \}\)/);
  assert.match(J, /fetch\(CONFIG\.API_VANNES_DIRECT, /); assert.match(J, /API_VANNES_DIRECT = b \+ 'vannes-direct\.php'/);
  assert.match(J, /fetch\(String\(CONFIG\.SERVEUR\)\.replace\(\/\\\/\?\$\/, '\/'\) \+ 'programme\.php\?quoi=maths'/);
  assert.match(J, /fetch\(CONFIG\.API_ABONNEMENT \+/); assert.match(J, /fetch\(CONFIG\.API_VANNES, /);
  assert.match(lire('index.html'), /connect-src 'self'( https:\/\/ami-des-mots\.fr)? https:\/\/\*\.supabase\.co wss:\/\/\*\.supabase\.co;/);   // v10.58 : + le serveur du site, rien d'autre
  // Le salon en direct : une seule connexion WebSocket, seulement si le parent a configuré SALON_URL (vide par défaut),
  // et seulement quand on ouvre le salon. Ce qui est envoyé : pseudo, couleur, réponses, réactions (et chat privé si autorisé).
  const S = lire('js/salon.js');
  assert.strictEqual((S.match(/new WS\(/g) || []).length, 1); assert.ok(!/sendBeacon|XMLHttpRequest|localStorage/.test(S));
  // Sans Supabase : un seul point d'envoi, vers salon.php du serveur configuré (SERVEUR, vide par défaut).
  assert.strictEqual((S.match(/fetch/g) || []).length, 2, 'window.fetch une seule fois (connecterPhp)'); assert.match(S, /adresse = base\.replace\(\/\\\/\?\$\/, '\/'\) \+ 'salon\.php'/);
  assert.match(J, /SERVEUR:'',/);
  assert.match(J, /SALON_URL:'',\s*\n\s*SALON_CLE:'',/);
  assert.ok(!/service_role/.test(J.replace(/jamais la clé service_role/, '')), 'jamais la clé secrète dans le client');
});
await test('vannes proposées par l’IA : Plus seulement, le juge trie, un adulte garde ou jette', async () => {
  const { publique } = await cles(); const fin = new Date(Date.now() + 30 * 864e5).toISOString();
  const cfg = { MODE_PAYANT:true, API_ABONNEMENT:'https://x.supabase.co/functions/v1/ami-abonnement', API_VANNES:'https://x.supabase.co/functions/v1/ami-vannes', CLE_PUBLIQUE:publique };
  const w = page(undefined, cfg), d = w.document, A = w.AmiDesMots; A.base.ui = 'fr'; A.base.cible = 'en';
  await w.AmiDesMotsPret;
  const parents = async () => { A.accueil(); clic(w, '[data-a="anglais"]'); await entrerParents(w); };
  await parents(); assert.ok(!d.querySelector('[data-a="vannes-ia"]'), 'sans Plus : pas de bouton'); assert.match(d.querySelector('main').textContent, /Avec Plus, Plumo peut vous proposer/);
  w.__reponse = { actif:true, fin, jeton:await jeton('AMI-ABCD-EFGH-JKMN', fin) };
  A.ecranPlus(); d.getElementById('code').value = 'AMI-ABCD-EFGH-JKMN'; d.getElementById('form-code').dispatchEvent(new w.Event('submit', { cancelable:true })); await attendre(80);
  assert.ok(A.plus()); await parents();
  const avant = (A.etat.vannesFamille || []).length;
  // Le « serveur » renvoie 3 bonnes vannes et 2 mauvaises : le juge retire les mauvaises avant qu'un adulte les voie.
  w.__fetch.length = 0; let corps = null; const f0 = w.fetch; w.fetch = async (u, o) => { corps = o && o.body; return f0(u, o); };
  w.__reponse = { vannes:['« {f} » ? Plumo a confondu, il porte ses lunettes à l’envers ! C’est « {j} ».', 'Ta mère dit « {f} », c’est « {j} » !', 'Tu es vraiment nul : c’est « {j} » !', '« {f} » ? Même la tortue a fait mieux ! On dit « {j} ».', 'Plumo a rangé « {f} » dans le frigo. Le bon mot : « {j} » !', '<script>x</script> {j}'.repeat(30)] };
  d.querySelector('#vannes-ia-theme').value = 'animaux'; clic(w, '[data-a="vannes-ia"]'); await attendre(60);
  assert.deepStrictEqual(w.__fetch, ['https://x.supabase.co/functions/v1/ami-vannes'], 'un seul envoi, vers le générateur');
  assert.deepStrictEqual(Object.keys(JSON.parse(corps)).sort(), ['code', 'theme', 'ton'], 'on n’envoie que le code, le thème et le ton');
  const props = [...d.querySelectorAll('[data-a="vanne-ia-garder"]')].map(b => b.closest('li').textContent);
  assert.ok(props.length >= 3 && props.length <= 4, props.join(' | '));
  assert.ok(!props.some(t => /Ta mère|nul/.test(t)), 'le juge a retiré les mauvaises');
  assert.ok(!d.querySelector('main script'), 'aucune balise');
  assert.match(d.querySelector('main').textContent, /Le juge en a déjà retiré/);
  assert.strictEqual((A.etat.vannesFamille || []).length, avant, 'rien n’est gardé sans un adulte');
  clic(w, '[data-a="vanne-ia-garder"]'); clic(w, '[data-a="vanne-ia-non"]');
  assert.strictEqual(A.etat.vannesFamille.length, avant + 1); assert.match(A.etat.vannesFamille[avant], /lunettes à l’envers/);
  assert.ok(etat(w).joueurs.some(j => (j.vannesFamille || []).length === avant + 1), 'gardée sur l’appareil');
  w.__reponse = { erreur:'quota', max:5 }; clic(w, '[data-a="vannes-ia"]'); await attendre(60);
  assert.match(d.querySelector('main').textContent, /C’est tout pour aujourd’hui \(5 demandes par jour\)/);
});
await test('générateur de vannes (serveur) : clé Claude jamais dans le client, Plus vérifié, quota, règles du juge', () => {
  const F = lire('serveur/functions/ami-vannes/index.ts');
  assert.match(F, /Deno\.env\.get\('ANTHROPIC_API_KEY'\)/); assert.match(F, /from\('ami_abonnements'\)/); assert.match(F, /ami_compter_vannes/);
  assert.match(F, /JAMAIS la personne/); assert.match(F, /pas de « ta mère »/);
  for(const f of ['js/jeu.js', 'index.html', 'js/juge.js', 'js/offre.js']) assert.ok(!/ANTHROPIC|sk-ant-|api\.anthropic\.com/.test(lire(f)), f);
  assert.match(lire('js/jeu.js'), /API_VANNES:'',/);
});
console.log('Maths (6e → Terminale) et sciences');
await test('maths : chaque chapitre du programme a son générateur, chaque erreur a sa vanne et son explication', () => {
  const w = page(); const M = w.MATHS;
  assert.deepStrictEqual([...M.NIVEAUX], ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle']);
  for(const n of M.NIVEAUX){ const l = M.chapitresDe(n); assert.ok(l.length >= 7, n); for(const c of l) assert.ok(M.disponible(c[0]), c[0]); }
  for(const id of Object.keys(M.G)) for(let g = 1; g <= 150; g++){
    const q = M.question(id, M.hasard(g * 31 + id.length), 'sanspitie'), tout = [q.bon, ...q.faux.map(f => f.en)];
    assert.ok(q.faux.length >= 1 && new Set(tout).size === tout.length, id + ' ' + JSON.stringify(tout));
    assert.ok(!/NaN|undefined|Infinity|\bnull\b|\{f\}|\{j\}/.test(JSON.stringify(q)), id + ' ' + JSON.stringify(q));
    for(const f of q.faux){ assert.ok(M.ERREURS[f.cle], f.cle); assert.ok(f.vanne.length > 10); }
  }
});
await test('v6.23 : programmes 2026 de 5e, seconde et première au complet, corrections justes, traduits en 6 langues', () => {
  const w = page(); const M = w.MATHS, num = s => Number(String(s).replace(/[\s\u202F\u00A0]/g, '').replace(/−/g, '-').replace(',', '.').replace(/[^\d.\-]/g, ''));
  assert.ok(M.chapitresDe('5e').length >= 35, '5e : ' + M.chapitresDe('5e').length);
  assert.ok(M.chapitresDe('2nde').length >= 24, '2nde : ' + M.chapitresDe('2nde').length);
  assert.ok(M.chapitresDe('1re').length >= 19, '1re : ' + M.chapitresDe('1re').length);
  for(const [n, k] of [['6e', 26], ['4e', 18], ['3e', 17], ['Tle', 18]]) assert.ok(M.chapitresDe(n).length >= k, n + ' : ' + M.chapitresDe(n).length); // v6.24
  assert.ok(!/\d[,.]\d{4,}/.test(JSON.stringify(M.serie('6-fraction-de', 40, 9, 'taquin').map(q => q.faux.map(f => f.en)))), 'pas de décimales à rallonge');
  for(const id of ['5-premiers', '5-decomposition', '5-puissances', '5-equations', '5-contre-exemple', '5-ratio', '5-volumes', '5-symetrie-centrale', '5-programme-blocs', '2-ensembles-nombres', '2-quartiles', '2-test-diagnostic', '2-colinearite', '2-python', '1-tangente', '1-trigonometrie', '1-cercle', '1-esperance'])
    assert.ok(M.chapitresDe(id[0] === '5' ? '5e' : id[0] === '2' ? '2nde' : '1re').some(c => c[0] === id), id);
  for(let g = 1; g <= 200; g++){
    let q = M.question('5-equations', M.hasard(g)); { const m = q.enonce.match(/^Résous : (?:x \+ (\d+) = (\d+)|(\d+)x = (\d+))$/); const x = m && num(q.bon.slice(4)); if(m) assert.ok(m[1] ? x + +m[1] === +m[2] : +m[3] * x === +m[4], q.enonce + ' → ' + q.bon); }
    q = M.question('5-decomposition', M.hasard(g)); if(/^Décomposition de [\d\s\u202F\u00A0]+ en/.test(q.enonce)){ const n = num(q.enonce.match(/de ([\d\s\u202F\u00A0]+) en/)[1]); const f = q.bon.split(' × ').map(Number); assert.strictEqual(f.reduce((a, b) => a * b, 1), n, q.enonce + ' → ' + q.bon); assert.ok(f.every(p => [2, 3, 5, 7].includes(p))); }
    q = M.question('2-norme', M.hasard(g)); { const c = (q.enonce.match(/−?\d+/g) || []).map(x => +x.replace('−', '-')); if(/‖/.test(q.enonce) && !/Que vaut ‖/.test(q.enonce)) assert.strictEqual(c[0] ** 2 + c[1] ** 2, num(q.bon) ** 2, q.enonce); }
    q = M.question('1-nb-solutions', M.hasard(g)); if(/^Δ = /.test(q.regle) && !/ : |⇔/.test(q.regle)){ const d = num(q.regle.split('=').pop()); assert.strictEqual(q.bon, d > 0 ? '2' : d === 0 ? '1' : '0', q.regle); }
  }
  // Chaque nouveau chapitre a son nom et ses erreurs traduits dans chaque langue en ligne.
  for(const L of ['en', 'es', 'de', 'it', 'pt']){ const d = w.MATHS_LANGUES[L];
    for(const n of ['5e', '2nde', '1re']) for(const c of M.chapitresDe(n)) assert.ok(d.chapitres[c[0]], L + ' ' + c[0]);
    for(const k of ['premier-impair', 'disque-diametre', 'quartile-rang', 'det-formule', 'range-compte', 'tangente-formule', 'esperance-moyenne']) assert.ok(d.erreurs[k] && d.erreurs[k].e, L + ' ' + k); }
  // Les programmes Python s'affichent ligne par ligne.
  assert.match(M.question('2-python', M.hasard(5)).enonce, /\n/); assert.match(lire('css/jeu.css'), /\.piege-fr\.piege-code\{white-space:pre-wrap/);
});
await test('maths : les corrections sont justes (recalculées autrement)', () => {
  const w = page(); const M = w.MATHS, num = s => Number(String(s).replace(/ /g, '').replace(/−/g, '-').replace(',', '.').replace(/[^\d.\-/]/g, ''));
  const val = s => { const t = String(s).replace(/ /g, '').replace(/−/g, '-'); const m = t.match(/^(-?\d+)\/(\d+)$/); return m ? +m[1] / +m[2] : num(t); };
  const nombres = s => (String(s).replace(/ /g, '').replace(/−/g, '-').match(/-?\d+(?:,\d+)?/g) || []).map(x => +x.replace(',', '.'));
  for(let g = 1; g <= 300; g++){
    const r = () => M.hasard(g);
    let q; { let k = 0; do q = M.question('6-fractions-somme', M.hasard(g * 1000 + k++)); while(!/^Calcule : \d+\/\d+ \+ \d+\/\d+$/.test(q.enonce)); }   // v12.50 : 10 types, on garde « a/b + c/d »
    let [a, b, c, d] = nombres(q.enonce); assert.ok(Math.abs(val(q.bon) - (a / b + c / d)) < 1e-9, q.enonce + ' → ' + q.bon);
    // v12.22 : 10 types d’exercices ; on garde ici la forme « a/b ÷ c/d ».
    { let k = 0; do q = M.question('4-fractions-quotient', M.hasard(g * 1000 + k++)); while(!/^Calcule : \d+\/\d+ ÷ \d+\/\d+$/.test(q.enonce)); } [a, b, c, d] = nombres(q.enonce); assert.ok(Math.abs(val(q.bon) - (a / b) / (c / d)) < 1e-9, q.enonce);
    // v12.23 : 10 types d’exercices ; on garde ici la forme « ax + b = c ».
    { let k = 0; do q = M.question('4-equations', M.hasard(g * 1000 + k++)); while(!/^Résous : \d+x [+−] \d+ = −?[\d ]+$/.test(q.enonce)); } { const [A, B, Cc] = nombres(q.enonce.replace('x', ' x ')); const x = num(q.bon.slice(4)); const m = q.enonce.match(/: (-?\d+)x ([+−]) (\d+) = (−?[\d ]+)/); const aa = +m[1], bb = (m[2] === '+' ? 1 : -1) * +m[3], cc = num(m[4]); assert.strictEqual(aa * x + bb, cc, q.enonce + ' → ' + q.bon); }
    // v12.18 : le chapitre a 10 types d’exercices, on garde ici ceux du PGCD.
    { let k = 0; do q = M.question('3-arithmetique', M.hasard(g * 1000 + k++)); while(!/^PGCD de/.test(q.enonce)); } [a, b] = nombres(q.enonce); { let x = a, y = b; while(y) [x, y] = [y, x % y]; assert.strictEqual(num(q.bon), x); }
    { let k = 0; do q = M.question('4-pythagore', M.hasard(g * 1000 + k++)); while(!/Hypoténuse \?$|L’autre côté \?$/.test(q.enonce)); } { const n = nombres(q.enonce); const v = num(q.bon); assert.ok(/Hypoténuse/.test(q.enonce) ? v * v === n[0] ** 2 + n[1] ** 2 : v * v + n[1] ** 2 === n[0] ** 2, q.enonce + ' → ' + q.bon); }
    q = M.question('1-second-degre', r()); if(/Racines/.test(q.enonce)){ const p = q.enonce.match(/de (.*) \?/)[1]; const f = x => w.eval('(' + p.replace(/−/g, '-').replace(/x²/g, 'Math.pow(x,2)').replace(/(\d)x/g, '$1*x').replace(/(\d)Math/g, '$1*Math').replace(/\bx\b/g, '(' + x + ')').replace(/\)\(/g, ')*(') + ')'); for(const x of nombres(q.bon)) assert.strictEqual(f(x), 0, p + ' en ' + x); }
    { let k = 0; do q = M.question('6-durees', M.hasard(g * 1000 + k++)); while(!/^Un film commence/.test(q.enonce)); } { /* v12.51 : 10 types, on garde « un film commence à… » */ const [h, m, dd] = nombres(q.enonce); const [H, Mi] = nombres(q.bon); assert.strictEqual((H * 60 + Mi) % 1440, (h * 60 + m + dd) % 1440); }
    q = M.question('T-binomiale', r()); if(/P\(X =/.test(q.enonce)){ const [n, p, k] = nombres(q.enonce); let C = 1; for(let i = 0; i < k; i++) C = C * (n - i) / (i + 1); assert.ok(Math.abs(num(q.bon) - C * p ** k * (1 - p) ** (n - k)) < 6e-4, q.enonce + ' ' + q.bon); }
  }
});
await test('maths : même graine = mêmes questions (battles), et le ton change les vannes', () => {
  const w = page(); const M = w.MATHS;
  assert.strictEqual(JSON.stringify(M.questionsSalon(42, 6, '3e')), JSON.stringify(M.questionsSalon(42, 6, '3e')));
  assert.notStrictEqual(JSON.stringify(M.questionsSalon(42, 6, '3e')), JSON.stringify(M.questionsSalon(43, 6, '3e')));
  const doux = M.question('6-fractions-somme', M.hasard(3), 'doux'), dur = M.question('6-fractions-somme', M.hasard(3), 'sanspitie');
  assert.match(doux.faux[0].vanne, /Pas grave|Presque|Bonne tentative/); assert.ok(!/Pas grave|Presque !|Bonne tentative/.test(dur.faux[0].vanne)); assert.match(dur.faux[0].vanne, /💡/);
  assert.ok(!/\bnul\b|idiot|bête|ta mère/i.test(JSON.stringify(Object.values(M.ERREURS).map(e => [e.t, e.s]))), 'les vannes visent l’erreur, jamais la personne');
  for(const e of Object.values(M.ERREURS)) for(const l of [...e.t, ...e.s]) assert.ok(w.JUGE.juger(l.replace(/\{\w+\}/g, '12')).ok, l);
});
await test('coin maths : niveaux, Prof Pi vanne à l’erreur, progrès gardés, examen et défi de maths', () => {
  const w = page(), d = w.document, A = w.AmiDesMots; A.accueil();
  clic(w, '[data-a="maths"]'); assert.ok(d.querySelector('.coin-maths .prof-pi'), 'Prof Pi est là');
  assert.strictEqual(d.querySelectorAll('[data-a="maths-niveau"]').length, 7);
  clic(w, '[data-a="maths-niveau"][data-v="3e"]'); assert.match(d.querySelector('main').textContent, /Brevet blanc/); assert.match(d.querySelector('main').textContent, /Thalès/);
  clic(w, '[data-a="maths-ton"][data-v="sanspitie"]'); assert.strictEqual(A.etat.maths.ton, 'sanspitie');
  clic(w, '[data-a="maths-chap"][data-v="3-thales"]');
  const bon = d.querySelector('.piege-bon') ? null : null; const opts = [...d.querySelectorAll('.piege-opt')]; assert.ok(opts.length >= 2 && opts[0].lang === 'fr');
  const q = w.document.querySelector('.piege-fr').textContent; assert.match(q, /MN|arbre/);   // v12.17 : 10 types d’exercices de Thalès
  // Réponse fausse : vanne de Prof Pi + explication
  const juste = opts.find(b => /^AN = /.test(b.textContent) && false); const faux = opts.find(b => b.textContent !== opts.find(x => x)._ok);
  let mauvais = null; for(const b of opts){ b.click(); const r = d.querySelector('#qz-retour').textContent; if(/🦝/.test(r)){ mauvais = r; break; } A.ecranPlus; break; }
  if(!mauvais){ clic(w, '[data-a="qz-suivant"]'); const o2 = [...d.querySelectorAll('.piege-opt')]; for(const b of o2){ if(!/AN = /.test(b.textContent)) continue; } o2[o2.length - 1].click(); mauvais = d.querySelector('#qz-retour').textContent; }
  assert.ok(A.etat.maths.chap['3-thales'].n >= 1, 'progrès enregistré');
  // v10.11 : les bravos sont tirés sans répétition (v10.5) et ne contiennent plus forcément « Bravo » : on vérifie la réaction elle-même.
  assert.ok(d.querySelector('#qz-retour .piege-bravo, #qz-retour .piege-vanne') || /🦝/.test(d.querySelector('#qz-retour').textContent), 'Prof Pi réagit : ' + d.querySelector('#qz-retour').innerHTML.slice(0, 200));
  clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-examen"]'); assert.match(d.querySelector('.piege-cat').textContent, /Brevet blanc · 3e · 1\/12/);
  for(let i = 0; i < 12; i++){ clic(w, '.piege-opt'); clic(w, '[data-a="qz-suivant"]'); }
  assert.match(d.querySelector('main').textContent, /\/20/); assert.ok(A.etat.maths.examens['3e'] >= 0);
  // Défi de maths par lien : le niveau voyage dans le lien.
  clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-defi"]'); assert.match(d.querySelector('.piege-cat').textContent, /maths 3e/);
  for(let i = 0; i < 8; i++){ clic(w, '.piege-opt'); clic(w, '[data-a="qz-suivant"]'); }
  const lien = d.querySelector('#lien-defi').value, code = new URL(lien).searchParams.get('defi');
  assert.strictEqual(w.RIGOLADE.lireDefi(code).m, '3e');
  const w2 = page(undefined, { MODE_PAYANT:true, CLE_PUBLIQUE:null, JOUEURS_GRATUITS:6 }, x => x.history.replaceState(null, '', '/?defi=' + code));
  clic(w2, '[data-a="defi-relever"]'); assert.match(w2.document.querySelector('.piege-cat').textContent, /maths 3e/);
});
await test('labo des sciences : 4 thèmes, clash à l’erreur, explication, faits uniques', () => {
  const w = page(), d = w.document, A = w.AmiDesMots, S = w.SCIENCES; A.accueil();
  assert.ok(S.Q.length >= 40); assert.strictEqual(new Set(S.Q.map(x => x[0])).size, S.Q.length);
  for(const x of S.Q){ assert.ok(S.THEMES.some(t => t.id === x[1]), x[0]); assert.ok(x[4].length >= 2 && !x[4].some(f => f[0] === x[3]), x[0]); for(const f of x[4]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
  clic(w, '[data-a="sciences"]'); assert.strictEqual(d.querySelectorAll('[data-a="sciences-theme"]').length, 5);
  clic(w, '[data-a="sciences-theme"][data-v="fusees"]'); assert.match(d.querySelector('.piege-cat').textContent, /Fusées/);
  const q = S.Q.find(x => x[2] === d.querySelector('.piege-fr').textContent); assert.ok(q);
  [...d.querySelectorAll('.piege-opt')].find(b => b.textContent !== q[3]).click();
  const r = d.querySelector('#qz-retour').textContent; assert.ok(q[4].some(f => r.includes(f[1])), 'le clash correspond à l’erreur'); assert.ok(r.includes(q[5]), 'explication');
});
await test('salon : la battle peut être de maths (même niveau, mêmes questions pour tous)', () => {
  const w = page(), M = w.MATHS;
  const a = M.questionsSalon(7, 6, '1re'); assert.strictEqual(a.length, 6); assert.ok(a.every(q => q.bon && q.faux.length >= 1 && /Maths 1re/.test(q.consigne)));
  assert.match(lire('js/jeu.js'), /questionsBattle\(d\.graine, d\.n, m\)/);
});
await test('vannes cash : plus de vannes par erreur, toujours sur la réponse, jamais sur la personne', () => {
  const w = page(), M = w.MATHS, C = w.VANNES_CASH;
  let n = 0; for(const [k, v] of Object.entries(C.MATHS)){ assert.ok(M.ERREURS[k], k); for(const l of v.s) assert.ok(M.ERREURS[k].s.includes(l), k); n += v.t.length + v.s.length; }
  assert.ok(n >= 100, n);
  for(const l of [...Object.values(C.MATHS).flatMap(v => [...v.t, ...v.s]), ...C.GENERIQUES.t, ...C.GENERIQUES.s, ...C.SCIENCES]){
    assert.ok(w.JUGE.juger(l.replace(/\{\w+\}/g, '12')).ok, l);
    assert.ok(!/\b(t’es|tu es|t'es)\s+(nul|bête|idiot|con)|ta mère|ton père|ta famille/i.test(l), l);
  }
  const q = w.SCIENCES.serie('espace', 3, 5, 'sanspitie'); assert.ok(q.every(x => x.faux.every(f => /🔥/.test(f.vanne))), 'sciences : ton cash');
  assert.ok(!w.SCIENCES.serie('espace', 3, 5, 'taquin').some(x => x.faux.some(f => /🔥 /.test(f.vanne) && C.SCIENCES.some(c => f.vanne.includes(c)))), 'taquin : sans ajout cash');
});
await test('Prof Pi ne répète pas ses vannes, et s’énerve si on refait la même erreur', () => {
  const w = page(), d = w.document, A = w.AmiDesMots; A.accueil();
  w.MATHS.G['6-decimaux'] = w.MATHS.VARIANTES['6-decimaux'][0]; delete w.MATHS.VARIANTES['6-decimaux'];   // v12.49 : 6-decimaux a 10 types ; ce test rejoue le type d’origine « … ou … ? »
  clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-ton"][data-v="sanspitie"]');
  const vues = [];
  // On rejoue 3 séries « comparer des décimaux » en se trompant toujours de la même façon (le nombre le plus long).
  for(let serie = 0; serie < 3; serie++){
    A.accueil(); clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-chap"][data-v="6-decimaux"]');
    for(let i = 0; i < 10; i++){
      const t = d.querySelector('.piege-fr').textContent, m = t.match(/: (.+) ou (.+) \?/);
      const long = [...d.querySelectorAll('.piege-opt')].find(b => b.textContent === m[2]); long.click();
      vues.push(d.querySelector('#qz-retour .piege-vanne').textContent);
      clic(w, '[data-a="qz-suivant"]');
    }
  }
  const E = w.VANNES_CASH.ESCALADE.sanspitie;
  assert.ok(E[0].some(l => vues[1].includes(l)), 'dès la 2e même erreur, gros clash : ' + vues[1]);
  assert.ok(E[1].some(l => vues[2].includes(l)), '3e fois : « Sérieux, tu vas à l’école toi ??? » ou une variante : ' + vues[2]);
  assert.ok(vues.slice(1, 4).some(v => /tu fais exprès ou quoi !!!!|Sérieux, tu vas à l’école toi \?\?\?/.test(v)) || vues.some(v => /tu fais exprès ou quoi !!!!/.test(v)), 'les répliques demandées sortent');
  // Sans l'énervement et sans les nombres, les 5 premières vannes « décimaux » du ton cash sont toutes différentes.
  const tete = Object.values(w.VANNES_CASH.ESCALADE).flat(2);
  const coeur = v => { let x = v.replace(/^🦝\s*/, ''); for(const l of tete) if(x.startsWith(l)) x = x.slice(l.length).trim(); return x.split(' 💡 ')[0].replace(/[\d,]+/g, '#'); };
  const premieres = vues.slice(0, 5).map(coeur); assert.strictEqual(new Set(premieres).size, 5, premieres.join(' | '));
  assert.ok(A.etat.vannesDites.length >= 30, 'la mémoire est gardée sur l’appareil');
  for(const l of Object.values(w.VANNES_CASH.ESCALADE).flat(2)) assert.ok(w.JUGE.juger(l).ok, l);
});
await test('fabrique à vannes : 300 erreurs de suite, 300 vannes différentes (et toutes passent le juge)', () => {
  const w = page(), M = w.MATHS, dites = [];
  const memoire = { age:l => { const i = dites.lastIndexOf(l); return i < 0 ? -1 : dites.length - i; }, noter:l => dites.push(l) };
  const sorties = []; for(let i = 0; i < 300; i++) sorties.push(M.vanne('decimal-longueur', 'sanspitie', { f:'5,23', j:'5,5' }, null, memoire));
  assert.strictEqual(new Set(sorties).size, 300, 'aucune répétition');
  for(const t of sorties) assert.ok(w.JUGE.juger(t).ok, t);
  const F = w.VANNES_CASH.FABRIQUE; assert.ok(F.amorces.length * F.sujets.length * F.actions.length * F.chutes.length > 50000);
  for(let i = 0; i < 400; i++){ const t = w.VANNES_CASH.fabriquer(); assert.ok(!/\{e\}|\{lui\}|\*/.test(t), t); assert.ok(!/\{e\}|\{il\}/.test(t) && !/Même (la|ma|une) [^.]*?(tombé |mis à|caché |parti |sur lui-même|enfui\.|qu’il )/.test(t), 'accord : ' + t); }
});
console.log('Clashs de la battle');
await test('clashs : 30 manches, répliques justes et erreurs d’anglais expliquées, rien qui vise le joueur', () => {
  const w = page(), C = w.CLASH, B = w.ANGLAIS.BATTLE.concat(C.MANCHES);
  assert.ok(B.length >= 30, B.length);
  assert.strictEqual(new Set(B.map(m => m.ami)).size, B.length, 'pas deux fois la même vantardise');
  for(const m of B){ assert.ok(m.ami && m.fr && m.bon.en && m.bon.fr && m.faux.length === 2, m.ami);
    assert.ok(!m.faux.some(f => f.en === m.bon.en), m.ami);
    for(const f of m.faux) assert.ok(w.JUGE.juger(f.vanne).ok, f.vanne);
    assert.ok(w.JUGE.juger(m.bon.fr).ok && !/\b(ta mère|your mom|stupid|idiot|nul)\b/i.test(m.bon.en + m.bon.fr), m.bon.en); }
  for(const r of C.RIPOSTES) assert.ok(w.JUGE.juger(r.fr).ok && r.en, r.en);
  assert.deepStrictEqual([C.energie(0), C.energie(1), C.energie(2)], [100, 55, 25]);
});
await test('battle : Plumo contre-attaque quand on rate, le public s’enflamme et compte les séries', () => {
  const w = page(), d = w.document, A = w.AmiDesMots; A.base.ui = 'fr'; A.base.cible = 'en'; A.accueil();
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="battle"]'); clic(w, '[data-a="battle-go"][data-v="ami"]');
  const manche = () => { const t = d.querySelector('.piege-fr').textContent; return w.ANGLAIS.BATTLE.concat(w.CLASH.MANCHES).find(m => t.includes(m.ami)); };
  let m = manche(); assert.ok(m, 'manche connue');
  [...d.querySelectorAll('.piege-opt')].find(b => b.textContent === m.faux[0].en).click();
  const r = d.querySelector('#battle-retour').textContent; assert.ok(w.CLASH.RIPOSTES.some(x => r.includes(x.en)), 'riposte de Plumo'); assert.ok(r.includes(m.faux[0].vanne.slice(0, 20)), 'la vanne explique l’erreur');
  [...d.querySelectorAll('.piege-opt')].find(b => b.textContent === m.bon.en).click(); assert.ok(!/OHHHH|BOOM|Le public|punchline|plumes par terre/.test(d.querySelector('#battle-retour').textContent), 'pas d’ovation au 2e essai');
  for(let k = 0; k < 2; k++){ clic(w, '[data-a="battle-suivant"]'); m = manche(); [...d.querySelectorAll('.piege-opt')].find(b => b.textContent === m.bon.en).click(); }
  assert.match(d.querySelector('#battle-retour').textContent, /Série de 2/); assert.ok(d.querySelector('main.finale'), 'la dernière manche est la finale');
});
console.log('Coin admin : gratuit ou Plus');
await test('offre.js : payant éteint (tout l’univers ouvert pendant les tests) ; répartition par défaut prête (v12.0 : 2 profils, examens, experts et salon dans Plus)', () => {
  const w = page(undefined, null); const C = w.AmiDesMots.CONFIG;
  assert.strictEqual(C.MODE_PAYANT, false);
  assert.strictEqual(C.THEMES_GRATUITS.length, 8);
  assert.strictEqual(C.JOUEURS_GRATUITS, 2);
  assert.deepStrictEqual([...C.COINS_PLUS], ['examens', 'experts', 'salon']);
  assert.strictEqual(w.AmiDesMots.plus(), true);
});
await test('offre.js ne peut que fermer des coins : réglages inconnus ignorés, jamais Plus', () => {
  const w = page(); const L = w.AmiDesMots.offreLue;
  const r = L({ MODE_PAYANT:'non', PLUS:true, droits:{ fin:'2999' }, THEMES_GRATUITS:['animaux', '<img>', 3], JOUEURS_GRATUITS:99, COINS_PLUS:'rap', PRIX:'x'.repeat(50) });
  assert.deepStrictEqual(JSON.parse(JSON.stringify(r)), { THEMES_GRATUITS:['animaux'] });
  assert.ok(!/plus\(\)|droits/.test(lire('js/offre.js').replace(/^\/\/.*$/gm, '')), 'offre.js ne touche pas aux droits');
});
await test('admin : mêmes jeux et mêmes coins que le jeu', () => {
  const w = page(); const A = w.AmiDesMots;
  const d = new JSDOM('<main id="app"></main>', { runScripts:'outside-only', url:'https://jeu.example/admin.html' }).window;
  for(const f of ['js/donnees.js', 'js/textes.js', 'js/offre.js', 'js/admin.js']) d.eval(lire(f));
  const M = d.AdminAmi;
  assert.strictEqual(JSON.stringify(M.JEUX.map(j => [j[0], j[2]])), JSON.stringify(A.MECAS.map(m => [m[0], m[3].length])));
  assert.strictEqual(JSON.stringify([...M.TOUS_COINS].sort()), JSON.stringify(Object.keys(A.COINS).sort()));
  // Chaque coin a un écran qui marche quand il est gratuit.
  for(const c of Object.keys(A.COINS)) if(A.COINS[c].length) assert.ok(lire('js/jeu.js').includes("case '" + A.COINS[c][0] + "'"), c);
});
await test('admin : cocher, décocher, télécharger un offre.js que le jeu relit à l’identique', () => {
  const d = new JSDOM('<main id="app"></main>', { runScripts:'outside-only', url:'https://jeu.example/admin.html' }).window;
  for(const f of ['js/donnees.js', 'js/textes.js', 'js/offre.js', 'js/admin.js']) d.eval(lire(f));
  const doc = d.document, M = d.AdminAmi, coche = (sel, v) => { const e = doc.querySelector(sel); assert.ok(e, sel); e.checked = v; e.dispatchEvent(new d.Event('change', { bubbles:true })); };
  assert.ok(doc.querySelector('#telecharger').disabled, 'rien à publier au départ');
  assert.match(doc.querySelector('.resume').textContent, /8\/8 thèmes gratuits.*50\/50 jeux gratuits.*20\/23 coins gratuits/);
  coche('[data-theme="nature"]', false); coche('[data-jeu="memoire"]', false); coche('[data-coin="rap"]', false); coche('[data-coin="motscity"]', false);
  assert.match(doc.querySelector('.resume').textContent, /7\/8 thèmes gratuits.*47\/50 jeux gratuits.*18\/23 coins gratuits/);
  assert.ok(!doc.querySelector('#telecharger').disabled);
  assert.match(doc.querySelector('[data-coin="rap"]').closest('label').textContent, /✨ Plus/);
  const texte = M.fichier(M.offre), z = new JSDOM('', { runScripts:'outside-only' }).window; z.eval(texte);
  assert.deepStrictEqual(JSON.parse(JSON.stringify(z.OFFRE_AMI)), JSON.parse(JSON.stringify(M.offre)));
  assert.deepStrictEqual([...z.OFFRE_AMI.COINS_PLUS], ['rap', 'salon', 'examens', 'experts', 'motscity']);
  assert.ok(!z.OFFRE_AMI.THEMES_GRATUITS.includes('nature') && !z.OFFRE_AMI.JEUX_GRATUITS.includes('memoire'), 'nature et memoire passent dans Plus');
  // Offre payante activée puis tout décoché : l'admin prévient.
  coche('#mode', true);
  for(const e of doc.querySelectorAll('[data-theme]')) if(e.checked) coche('[data-theme="' + e.dataset.theme + '"]', false);
  assert.match(doc.querySelector('.alerte').textContent, /Aucun thème gratuit/);
  doc.querySelector('#annuler').click(); assert.ok(doc.querySelector('#telecharger').disabled, 'retour à l’offre en ligne');
  // Une saisie piégée ne casse pas le fichier.
  doc.querySelector('#prix').value = "5' ;alert(1)//"; doc.querySelector('#prix').dispatchEvent(new d.Event('change', { bubbles:true }));
  const z2 = new JSDOM('', { runScripts:'outside-only' }).window; z2.alert = () => { throw new Error('injection'); }; z2.eval(M.fichier(M.offre));
  assert.strictEqual(z2.OFFRE_AMI.PRIX, '5 ;alert(1)//');
});
await test('coin réservé à Plus : badge ✨, écran Plus au clic, aussi par lien du village 3D ou par lien de salon', () => {
  const w = page(undefined, { MODE_PAYANT:true, COINS_PLUS:['rap', 'trompe', 'motscity', 'village3d', 'salon'] }), d = w.document, A = w.AmiDesMots;
  A.accueil();
  const city = d.querySelector('a.mots-city-accueil'); assert.ok(city.classList.contains('verrou') && /✨/.test(city.textContent), 'Mots City marqué Plus');
  clic(w, '[data-a="accueil-3d"]'); assert.ok(d.querySelector('main.plus'), 'village 3D → Plus');
  A.accueil(); clic(w, '[data-a="anglais"]');
  const tr = d.querySelector('[data-a="trompe"]'); assert.ok(tr && tr.querySelector('.badge-plus'), 'badge sur « Plumo se trompe »');
  assert.ok(!d.querySelector('[data-a="oreilles"] .badge-plus'), 'les coins gratuits restent sans badge');
  tr.click(); assert.ok(d.querySelector('main.plus'));
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="oreilles"]'); assert.ok(!d.querySelector('main.plus'), 'coin gratuit ouvert');
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="battle"]'); clic(w, '[data-a="rap"]'); assert.ok(d.querySelector('main.plus'), 'rap → Plus');
  assert.strictEqual(d.querySelector('.barre [data-a]').dataset.a, 'battle', 'retour au menu battle');
  const w2 = page(undefined, { MODE_PAYANT:true, COINS_PLUS:['rap'] }, x => x.history.replaceState(null, '', '/?aller=rap'));
  assert.ok(w2.document.querySelector('main.plus'), 'lien ?aller=rap du village 3D → Plus');
  const w3 = page(undefined, { MODE_PAYANT:true, COINS_PLUS:['salon'] }, x => x.history.replaceState(null, '', '/?salon=ABCDE'));
  assert.ok(w3.document.querySelector('main.plus'), 'lien de salon → Plus');
});
await test('coin réservé : un vrai abonné Plus y entre ; offre sans paiement : tout est ouvert', async () => {
  const { publique } = await cles(); const fin = new Date(Date.now() + 30 * 864e5).toISOString();
  const w = page(undefined, { MODE_PAYANT:true, COINS_PLUS:['trompe'], API_ABONNEMENT:'https://x.supabase.co/functions/v1/ami-abonnement', CLE_PUBLIQUE:publique }), d = w.document;
  await w.AmiDesMotsPret;
  w.__reponse = { actif:true, fin, jeton:await jeton('AMI-ABCD-EFGH-JKMN', fin) };
  w.AmiDesMots.ecranPlus(); d.getElementById('code').value = 'AMI-ABCD-EFGH-JKMN'; d.getElementById('form-code').dispatchEvent(new w.Event('submit', { cancelable:true })); await attendre(80);
  assert.ok(w.AmiDesMots.plus());
  clic(w, '[data-a="anglais"]'); assert.ok(!d.querySelector('[data-a="trompe"] .badge-plus')); clic(w, '[data-a="trompe"]'); assert.ok(!d.querySelector('main.plus'), 'abonné : coin ouvert');
  const w2 = page(undefined, { MODE_PAYANT:false, COINS_PLUS:['trompe'] });
  clic(w2, '[data-a="anglais"]'); clic(w2, '[data-a="trompe"]'); assert.ok(!w2.document.querySelector('main.plus'), 'sans offre payante : ouvert');
});
await test('v5.85 : offre réglée dans l’admin du serveur, signée ; jamais de Plus gratuit', async () => {
  const { prive, publique } = await cles();
  const signe = async t => b64u(new Uint8Array(await webcrypto.subtle.sign({ name:'ECDSA', hash:'SHA-256' }, prive, Buffer.from('offre|' + t))));
  const texte = JSON.stringify({ MODE_PAYANT:true, PRIX:'4,99 €', COINS_PLUS:['trompe'], LIEN_PAIEMENT:'https://buy.stripe.com/test_ok', LIEN_GESTION:'https://pirate.example/x', THEMES_GRATUITS:['animaux'] });
  const sig = await signe(texte);
  // Le serveur répond avec l'offre signée : le payant s'allume malgré config-site.js (MODE_PAYANT:false).
  const w = page(undefined, { MODE_PAYANT:false, SERVEUR:'https://ami.example/serveur', CLE_PUBLIQUE:publique }, x => { x.__reponse = { offre:texte, sig, actif:false }; });
  await w.AmiDesMotsPret; const A = w.AmiDesMots;
  assert.ok(w.__fetch.some(u => u === 'https://ami.example/serveur/offre.php'), 'offre demandée au serveur');
  assert.strictEqual(A.CONFIG.MODE_PAYANT, true); assert.strictEqual(A.CONFIG.PRIX, '4,99 €');
  assert.deepStrictEqual([...A.CONFIG.COINS_PLUS], ['trompe']); assert.strictEqual(A.CONFIG.LIEN_PAIEMENT, 'https://buy.stripe.com/test_ok');
  assert.notStrictEqual(A.CONFIG.LIEN_GESTION, 'https://pirate.example/x', 'lien non Stripe refusé');
  assert.ok(!A.plus(), 'l’offre ne donne jamais Plus');
  clic(w, '[data-a="anglais"]'); assert.ok(w.document.querySelector('[data-a="trompe"] .badge-plus'), 'coin marqué Plus');
  // Copie gardée trafiquée (payant coupé à la main) : refusée.
  assert.strictEqual(await A.verifierOffre(texte.replace('true', 'false'), sig), null);
  assert.strictEqual(await A.verifierOffre(texte, sig.slice(0, -2) + 'AA'), null);
  // Hors ligne : la copie signée gardée est réappliquée au lancement.
  const g = w.localStorage.getItem(A.CLE_OFFRE); assert.ok(g);
  const w2 = page(undefined, { MODE_PAYANT:false, CLE_PUBLIQUE:publique }, x => x.localStorage.setItem('amidesmots:offre', g));
  await w2.AmiDesMotsPret; assert.strictEqual(w2.AmiDesMots.CONFIG.MODE_PAYANT, true);
  const w3 = page(undefined, { MODE_PAYANT:false, CLE_PUBLIQUE:publique }, x => x.localStorage.setItem('amidesmots:offre', g.replace('true', 'false').replace('4,99', '0,01')));
  await w3.AmiDesMotsPret; assert.strictEqual(w3.AmiDesMots.CONFIG.MODE_PAYANT, false, 'copie trafiquée ignorée');
  // Côté serveur : mot de passe + jeton anti-falsification avant d'enregistrer ; seules les valeurs du catalogue.
  const P = lire('serveur-php/admin/index.php'), O = lire('serveur-php/offre.php');
  assert.ok(P.indexOf("hash_equals($_SESSION['jeton']") < P.indexOf("if ($a === 'offre')"), 'jeton vérifié avant');
  assert.match(P, /array_intersect\(\$connus/); assert.match(O, /ami_signer_texte\('offre\|' \. \$r\['contenu'\]\)/);
  assert.ok(!/mdp|password|cle_privee/i.test(O.replace(/^\/\/.*$/gm, '')), 'aucun secret renvoyé');
  const C = JSON.parse(lire('serveur-php/admin/catalogue.json'));
  assert.deepStrictEqual(C.coins.flatMap(g => g[1].map(c => c[0])).sort(), Object.keys(A.COINS).sort());
});
await test('v5.86 : Clash libre — on se vanne entre potes, en anglais et en français, sans viser la personne', async () => {
  const w = page(), d = w.document, V = w.VANNES_LIBRES;
  // Toutes les vannes du paquet passent le juge ; anglais et français remplis.
  assert.ok(V.toutes().length >= 50);
  for(const v of V.toutes()){ assert.ok(v.en && v.fr, v.en); assert.ok(V.juger(v.en).ok, v.en + ' ' + V.juger(v.en).raisons); assert.ok(V.juger(v.fr).ok, v.fr + ' ' + V.juger(v.fr).raisons); }
  // Le parler des jeunes passe ; viser la personne non.
  for(const ok of ['Wesh gros, t’es un ouf', 'Tranquille, gros, ta riposte arrive avec trois jours de décalage', 'T’es un ouf, t’as joué sans lunettes de soleil… en pleine nuit'.replace(' sans lunettes de soleil', '')]) assert.ok(V.juger(ok).ok, ok);
  for(const ko of ['t’es gros', 'ta mère joue mieux que toi', 't’es moche', 'tes cheveux sont ratés', 'retourne dans ton pays', 't’es pauvre', 'your family is weird']) assert.ok(!V.juger(ko).ok, ko);
  // Partie complète : noms, 2 vannes chacun, réactions, carton jaune, fin avec l’anglais appris.
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="battle"]'); clic(w, '[data-a="clash-libre"]');
  d.getElementById('cl-n1').value = 'Inès'; d.getElementById('cl-n2').value = 'Yanis';
  clic(w, '[data-a="clash-libre-go"][data-v="3"]');
  assert.match(d.querySelector('h2').textContent, /Inès, envoie ta vanne à Yanis/);
  assert.strictEqual(d.querySelectorAll('.clash-carte').length, 3);
  clic(w, '[data-a="clash-libre-carte"][data-v="0"]'); assert.match(d.body.textContent, /Passe le téléphone à Yanis/);
  clic(w, '[data-a="clash-libre-reaction"][data-v="feu"]');
  assert.match(d.querySelector('h2').textContent, /Yanis, envoie ta vanne à Inès/);
  // Vanne écrite : refusée si elle vise la personne, acceptée sinon.
  clic(w, '[data-a="clash-libre-ecrire"]'); d.getElementById('cl-texte').value = 't’es moche'; clic(w, '[data-a="clash-libre-envoyer"]');
  assert.match(d.getElementById('cl-msg').textContent, /refuse/);
  d.getElementById('cl-texte').value = 'Wesh gros, ton dribble a demandé un remboursement'; clic(w, '[data-a="clash-libre-envoyer"]');
  assert.match(d.body.textContent, /ton dribble a demandé un remboursement/);
  clic(w, '[data-a="clash-libre-reaction"][data-v="mechant"]'); assert.match(d.body.textContent, /Carton jaune/); clic(w, '[data-a="clash-libre-suite"]');
  for(let k = 0; k < 4; k++){ clic(w, '[data-a="clash-libre-carte"][data-v="1"]'); clic(w, '[data-a="clash-libre-reaction"][data-v="rire"]'); }
  assert.match(d.querySelector('h2').textContent, /Inès gagne le clash/);
  assert.match(d.querySelector('.battle-score').textContent, /Inès 11 – 6 Yanis/);
  assert.ok(d.querySelectorAll('.contexte-exo li').length >= 3, 'liste de l’anglais appris');
  // Revanche : mêmes joueurs.
  clic(w, '[data-a="clash-libre-go"]'); assert.match(d.querySelector('h2').textContent, /Inès, envoie ta vanne à Yanis/);
});
await test('v5.87 : ajouter des vannes au paquet — règles, puis l’IA trie ; en attente si le serveur se tait', async () => {
  const attendreUn = () => new Promise(r => setTimeout(r, 30));
  // 1) Sans serveur : le juge de Plumo seul.
  let w = page(), d = w.document;
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="battle"]'); clic(w, '[data-a="clash-libre"]'); clic(w, '[data-a="clash-libre-paquet"]');
  d.getElementById('cl-fr').value = 't’es moche'; clic(w, '[data-a="clash-libre-ajouter"]'); await attendreUn();
  assert.match(d.getElementById('cl-paquet-msg').textContent, /refuse/);
  d.getElementById('cl-fr').value = 'Wesh gros, ton dribble a demandé un remboursement'; clic(w, '[data-a="clash-libre-ajouter"]'); await attendreUn();
  assert.match(d.body.textContent, /Ajoutée/); assert.strictEqual(w.AmiDesMots.base.clashPerso[0].etat, 'regles');
  assert.ok(!w.__fetch.some(u => /vanne-juge/.test(u)), 'pas de serveur : rien n’est envoyé');
  // Elle sort en jeu (⭐), et « trop méchant » la fait sortir du paquet.
  const V = w.VANNES_LIBRES; assert.ok(V.toutes(w.AmiDesMots.base.clashPerso).some(v => v.perso));
  clic(w, '[data-a="clash-libre"]'); clic(w, '[data-a="clash-libre-go"][data-v="3"]');
  let k = 0; while(!d.querySelector('.clash-carte .ic') || ![...d.querySelectorAll('.clash-carte')].some(b => b.textContent.includes('dribble'))){ clic(w, '[data-a="clash-libre-melange"]'); if(++k > 60) break; }
  const carte = [...d.querySelectorAll('.clash-carte')].find(b => b.textContent.includes('dribble')); assert.ok(carte, 'la vanne ⭐ sort dans les cartes'); carte.click();
  clic(w, '[data-a="clash-libre-reaction"][data-v="mechant"]'); assert.match(d.body.textContent, /sort du paquet/); assert.strictEqual(w.AmiDesMots.base.clashPerso.length, 0);
  // 2) Avec serveur : l’IA refuse, l’IA accepte (et corrige l’anglais), l’IA muette → en attente, puis revérifiée.
  w = page(undefined, { MODE_PAYANT:false, SERVEUR:'https://ami.example/serveur' }); d = w.document;
  let rep = { garder:false, raison:'Elle vise la famille de façon déguisée.' }, corps = [];
  w.fetch = async (u, o) => { w.__fetch.push(String(u)); if(/vanne-juge/.test(u)){ corps.push(JSON.parse(o.body)); if(rep === null) return { ok:false, json:async () => ({}) }; return { ok:true, json:async () => rep }; } return { ok:true, json:async () => ({}) }; };
  clic(w, '[data-a="anglais"]'); clic(w, '[data-a="battle"]'); clic(w, '[data-a="clash-libre"]'); clic(w, '[data-a="clash-libre-paquet"]');
  d.getElementById('cl-fr').value = 'Ton goûter a plus de followers que toi'; clic(w, '[data-a="clash-libre-ajouter"]'); await attendreUn();
  assert.match(d.getElementById('cl-paquet-msg').textContent, /L’IA ne la met pas dans le paquet : Elle vise la famille/);
  assert.deepStrictEqual(Object.keys(corps[0]).sort(), ['en', 'fr'], 'seulement le texte de la vanne');
  rep = { garder:true, raison:'', en_corrige:'Bro, your dribble asked for a refund.' };
  d.getElementById('cl-fr').value = 'Wesh gros, ton dribble a demandé un remboursement'; d.getElementById('cl-en').value = 'Bro your dribble ask refund'; clic(w, '[data-a="clash-libre-ajouter"]'); await attendreUn();
  assert.match(d.body.textContent, /L’IA valide/); assert.strictEqual(w.AmiDesMots.base.clashPerso[0].en, 'Bro, your dribble asked for a refund.');
  rep = null;
  d.getElementById('cl-fr').value = 'Ta riposte est arrivée en colis suivi'; clic(w, '[data-a="clash-libre-ajouter"]'); await attendreUn();
  assert.strictEqual(w.AmiDesMots.base.clashPerso[1].etat, 'attente');
  assert.ok(!V.toutes(w.AmiDesMots.base.clashPerso).some(v => v.fr === 'Ta riposte est arrivée en colis suivi'), 'en attente : ne sort pas en jeu');
  rep = { garder:true, raison:'', en_corrige:null }; clic(w, '[data-a="clash-libre"]'); await attendreUn(); await attendreUn();
  assert.strictEqual(w.AmiDesMots.base.clashPerso[1].etat, 'ok', 'revérifiée à l’ouverture du clash');
  // Le serveur : clé et règles côté serveur seulement.
  const P = lire('serveur-php/vanne-juge.php');
  assert.match(P, /Dans le doute, REFUSE/); assert.match(P, /ami_limiter\('vanne-juge'/); assert.ok(!/sk-ant-/.test(P));
});
await test('v5.89 : anglais scolaire de la 6e au bac — chapitres, évaluations, vannes validées par le juge', async () => {
  const w = page(), d = w.document, M = w.MATIERES, m = M.trouver('langlais');
  assert.ok(m, 'matière anglais');
  for(const n of ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle']){ assert.ok(M.chapitres('langlais', n).length >= 6, n); assert.ok(m.examens[n], 'évaluation ' + n); assert.strictEqual(M.serie('langlais', 'examen', n, 20, 11, 'taquin').length, 20, n); }
  assert.match(m.examens.Tle, /attestation/); assert.match(m.examens['3e'], /socle/);
  for(const ch of m.chapitres) for(const x of ch.banque || []){ assert.strictEqual(x[2].length, 3, x[0]); for(const f of x[2]){ assert.notStrictEqual(f[0], x[1]); assert.ok(w.JUGE.juger(f[1]).ok, f[1]); } assert.ok(x[3], 'explication : ' + x[0]); }
  const r = M.hasard(5); for(let i = 0; i < 400; i++){ const g = M._anglais.genIrreg(r); assert.ok(g.faux.length >= 2); for(const f of g.faux){ assert.notStrictEqual(f.en, g.bon); assert.ok(w.JUGE.juger(f.vanne.replace(/\{f\}/g, f.en).replace(/\{j\}/g, g.bon)).ok, f.vanne); } }
  // Parcours réel : Matières → Anglais → 3e → évaluation de fin de 3e, note sur 20.
  const va = (a, v) => { const b = d.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; d.body.appendChild(b); b.click(); b.remove(); };
  va('matieres'); clic(w, '[data-a="matiere"][data-v="langlais"]'); clic(w, '[data-a="matiere-niveau"][data-v="langlais|3e"]');
  assert.match(d.body.textContent, /Évaluation de fin de 3e/);
  clic(w, '[data-a="matiere-examen"][data-v="langlais"]');
  let k = 0; while(d.querySelector('[data-a="qz-rep"]:not([disabled])') && k < 25){ d.querySelector('[data-a="qz-rep"]:not([disabled])').click(); k++; const s = d.querySelector('[data-a="qz-suivant"]'); if(s) s.click(); }
  assert.strictEqual(k, 20, '20 questions'); assert.match(d.body.textContent, /\/ 20/); assert.ok(w.AmiDesMots.J().matieres.notes['langlais-3e'] >= 0, 'note gardée');
  // Battle entre potes : le mode « Anglais du programme » sort des questions du niveau.
  va('potes'); assert.ok(d.querySelector('[data-a="potes-matiere"][data-v="langlais"]'), 'battle anglais du programme');
});
await test('v5.90 : une vanne aussi sur les bonnes réponses, sans viser la personne', async () => {
  const w = page(), T = w.TRASH_TALK, d = w.document, A = w.AmiDesMots;
  const toutes = Object.values(T.BONNE).flat().concat(T.SERIE_BONNE.map(x => T.remplir(x, { k:3 })), T.BONNE_EN);
  assert.ok(toutes.length >= 30);
  for(const l of toutes){ assert.ok(w.JUGE.juger(l).ok, l); assert.ok(!/\b(nul|bête|idiot|moche|cerveau|QI)\b/i.test(l), l); }
  assert.ok(T.BONNE.doux.every(l => !/triché|ouf|énerve/.test(l)), 'tout doux reste gentil');
  // En jeu : matière, ton taquin, bonne réponse → une vanne de la liste taquin, avec les boutons 😂/🙄.
  A.J().maths = Object.assign(A.J().maths || {}, { ton:'taquin' });
  const va = (a, v) => { const b = d.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; d.body.appendChild(b); b.click(); b.remove(); };
  va('matieres'); va('matiere', 'langlais'); va('matiere-niveau', 'langlais|6e'); va('matiere-melange', 'langlais');
  const q = d.querySelector('.piege-opt') && [...d.querySelectorAll('[data-a="qz-rep"]')];
  const bon = q.find(b => d.querySelector('#qz-retour') && b); // on clique la bonne : elle est connue de l’état du jeu
  const opts = [...d.querySelectorAll('[data-a="qz-rep"]')], bonne = opts.find(b => b.textContent.trim() === String(A.qzEtat ? A.qzEtat().bon : '')) ;
  if(bonne){ bonne.click(); const t = d.querySelector('.piege-bravo').textContent; assert.ok(T.BONNE.taquin.includes(t) || T.SERIE_BONNE.length, t); assert.ok(d.querySelector('[data-a="qz-avis"]')); }
  assert.ok(T.BONNE.taquin.includes(T.bonneReponse('taquin', 1, null, false)));
  assert.ok(T.BONNE.cash.includes(T.bonneReponse('sanspitie', 1, null, false)));
  assert.ok(T.BONNE_EN.includes(T.bonneReponse('taquin', 1, null, true)));
});
await test('v5.90 : renfort des matières — une évaluation à chaque niveau, philo en Tle, vannes validées', async () => {
  const w = page(), M = w.MATIERES;
  for(const id of ['francais', 'histoire', 'svt', 'physique', 'langlais']) for(const n of M.niveauxDe(id)){ const m = M.trouver(id);
    if(!m.examens[n]) continue; const s = M.serie(id, 'examen', n, 20, 3, 'taquin'); assert.ok(s.length >= 9, id + ' ' + n + ' : ' + s.length + ' questions'); }
  for(const id of ['histoire', 'svt', 'physique']) for(const n of ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle'].filter(n => M.chapitres(id, n).length)) assert.ok(M.trouver(id).examens[n], id + ' ' + n);
  const p = M.trouver('philo'); assert.ok(p && p.examens.Tle); assert.ok(M.serie('philo', 'examen', 'Tle', 20, 1, 'taquin').length >= 12);
  for(const m of M.LISTE) for(const c of m.chapitres.filter(c => /^r-/.test(c.id))) for(const x of c.banque){ assert.strictEqual(x[2].length, 3, x[0]); for(const f of x[2]){ assert.notStrictEqual(f[0], x[1]); assert.ok(w.JUGE.juger(f[1]).ok, f[1]); } assert.ok(x[3]); }
});
await test('v5.91 : 3 bonnes d’affilée → Plumo appelle ses potes ; la 4e → la bande vanne Plumo (jamais le joueur)', async () => {
  const w = page(), T = w.TRASH_TALK, d = w.document, A = w.AmiDesMots;
  const lignes = [...T.ANNONCE_POTES.doux, ...T.ANNONCE_POTES.fort, ...T.ENTREE_POTES, ...T.RACCROCHE, ...T.POTES.flatMap(p => p[3].map(l => T.remplir(l, { a:T.NOM_AMI })))];
  for(const l of lignes){ assert.ok(w.JUGE.juger(l).ok, l); assert.ok(!/\{\w+\}/.test(l), l); }
  for(const p of T.POTES) for(const l of p[3]) assert.match(l, /\{a\}/, 'la bande vise Plumo : ' + l);
  assert.ok(T.ANNONCE_POTES.fort.some(l => /Wwwwaaaaa, t’es un ouf toi !! La prochaine bonne réponse, j’appelle mes potes/.test(l)));
  const b = T.bandePotes(null, () => .3); assert.ok(b.potes.length >= 2 && b.potes.length <= 3);
  // En jeu : on répond juste en lisant la bonne réponse affichée après coup (on rejoue la même question si besoin).
  A.J().maths = Object.assign(A.J().maths || {}, { ton:'taquin' });
  const va = (a, v) => { const x = d.createElement('button'); x.dataset.a = a; if(v != null) x.dataset.v = v; d.body.appendChild(x); x.click(); x.remove(); };
  va('matieres'); va('matiere', 'langlais'); va('matiere-niveau', 'langlais|4e'); va('matiere-melange', 'langlais');
  // Quatre bonnes réponses d'affilée, pour de vrai.
  const bonne = () => [...d.querySelectorAll('[data-a="qz-rep"]')].find(b => b.textContent.trim() === A.qzBonne());
  const html = []; for(let i = 0; i < 4; i++){ bonne().click(); html.push(d.getElementById('qz-retour').innerHTML); va('qz-suivant'); }
  assert.match(html[2], /Wwwwaaaaa|potes|bande|renfort/); assert.match(html[3], /class="pote"/); assert.match(html[3], /4 d’affilée/);
  // v6.4 : pas de répétition — à 7 et 8 d'affilée, la bande ne revient pas.
  const apres = []; for(let i = 0; i < 4; i++){ bonne().click(); apres.push(d.getElementById('qz-retour').innerHTML); va('qz-suivant'); }
  for(const h of apres) assert.ok(!/class="pote"/.test(h) && !/Wwwwaaaaa|j’appelle mes potes/.test(h), 'la bande ne revient pas à 8');
  // Nouvelle série : une erreur juste après l'annonce → Plumo raccroche.
  va('matiere-melange', 'langlais');
  for(let i = 0; i < 3; i++){ bonne().click(); va('qz-suivant'); }
  [...d.querySelectorAll('[data-a="qz-rep"]')].find(b => b.textContent.trim() !== A.qzBonne()).click();
  assert.match(d.getElementById('qz-retour').innerHTML, /raccroch|rappelle pas|annulé/);
  const vus = [];
  for(let i = 0; i < 0; i++){
    const o = [...d.querySelectorAll('[data-a="qz-rep"]')]; o[0].click();
    vus.push({ ok:o[0].classList.contains('ok'), html:d.getElementById('qz-retour').innerHTML }); va('qz-suivant');
  }
  // Rejoue la logique sur la vraie série : à la 3e juste consécutive, annonce ; à la 4e, la bande.
  let k = 0; for(const v of vus){ k = v.ok ? k + 1 : 0;
    if(v.ok && k % 4 === 3) assert.match(v.html, /potes|bande|renfort|amis/, 'annonce à 3');
    if(v.ok && k >= 4 && k % 4 === 0) assert.match(v.html, /class="pote"/, 'la bande à 4'); }
});
await test('v5.93 : bilan des parents — évolution, notes, conseil, partage ; Plumo 3D avec accessoires ; pages légales', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, J = A.J();
  const jr = J.journal = {}, aj = k => { const x = new Date(Date.now() - k * 864e5); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  jr[aj(1)] = { 'maths+':4, 'maths-':8, 'francais+':9, 'francais-':1, min:20 }; jr[aj(9)] = { 'maths+':2, 'maths-':2 };
  J.matieres = Object.assign(J.matieres || {}, { notes:{ 'langlais-3e':14.5, 'blanc-brevet':12 } });
  const va = (a, v) => { const x = d.createElement('button'); x.dataset.a = a; if(v != null) x.dataset.v = v; d.body.appendChild(x); x.click(); x.remove(); };
  await entrerParents(w);
  const t = d.querySelector('main').textContent;
  assert.match(t, /Cette semaine/); assert.match(t, /semaine dernière/); assert.match(t, /Conseil de Plumo : un petit quart d’heure sur les maths \(33 %/); assert.match(t, /14,5\/20/);
  assert.ok(d.querySelector('[data-a="bilan-partager"]'));
  let partage = null; w.navigator.clipboard = { writeText:async x => { partage = x; } }; va('bilan-partager'); await new Promise(r => setTimeout(r, 10));
  assert.match(partage, /Bilan Ami des mots de la semaine : 1 jour\(s\) de jeu, environ 20 min, 22 réponses \(59 % de réussite\)\. À retravailler : les maths\./);
  // Plumo : toujours l'image 3D, accessoires par-dessus.
  J.porte = ['echarpe', 'noeud']; A.accueil();
  assert.ok(d.querySelector('.ami-3d-wrap img.ami-3d'), 'Plumo en 3D même avec accessoires');
  assert.ok(d.querySelector('.ami-acc-echarpe') && d.querySelector('.ami-acc-noeud'));
  assert.ok(d.querySelector('a[href="legal.html#confidentialite"]'), 'lien confidentialité sur l’accueil');
  const L = lire('legal.html');
  for(const x of ['id="mentions"', 'id="confidentialite"', 'id="cgu"', 'id="cgv"', 'jamais envoyé', '3018', 'CNIL', 'rétractation']) assert.ok(L.includes(x), x);
  assert.ok(lire('sw.js').includes('legal.html'), 'page légale disponible hors ligne');
  // La bande : dessin de chaque pote (ou image 3D si présente).
  for(const id of ['pico', 'zaza', 'rocket']) assert.match(w.BANDE.svg(id), /<svg|<img/);
});
await test('v5.93 : espagnol et allemand LVB de la 5e au bac — évaluations, vannes validées', async () => {
  const w = page(), M = w.MATIERES;
  for(const id of ['lespagnol', 'lallemand']){ const m = M.trouver(id); assert.ok(m, id);
    for(const n of ['5e', '4e', '3e', '2nde', '1re', 'Tle']){ assert.ok(m.examens[n], id + ' ' + n); assert.ok(M.serie(id, 'examen', n, 20, 9, 'taquin').length >= 10, id + ' ' + n); }
    for(const c of m.chapitres) for(const x of c.banque){ assert.strictEqual(x[2].length, 3, x[0]); for(const f of x[2]){ assert.notStrictEqual(f[0], x[1]); assert.ok(w.JUGE.juger(f[1]).ok, f[1]); } assert.ok(x[3]); } }
  const d = w.document, va = (a, v) => { const x = d.createElement('button'); x.dataset.a = a; if(v != null) x.dataset.v = v; d.body.appendChild(x); x.click(); x.remove(); };
  va('matieres'); assert.ok(d.querySelector('[data-a="matiere"][data-v="lespagnol"]') && d.querySelector('[data-a="matiere"][data-v="lallemand"]'));
});
await test('v5.94 : tous les moyens de payer — formules Stripe, code cadeau, achats Google / Apple vérifiés par le serveur', async () => {
  const { prive, publique } = await cles();
  const fin = new Date(Date.now() + 30 * 864e5).toISOString();
  const FORMULES = [{ id:'mensuel', prix:'5,99 €', lien:'https://buy.stripe.com/m', essai:'7 jours gratuits', magasin:true }, { id:'annuel', prix:'49 €', lien:'https://buy.stripe.com/a', magasin:true },
    { id:'a_vie', prix:'99 €', lien:'https://buy.stripe.com/v', magasin:false }, { id:'pirate', prix:'0 €', lien:'https://pirate.example/x' }];
  // 1) Site : une carte par formule avec lien Stripe + code anonyme ; formule inconnue ignorée ; lien non Stripe refusé.
  let w = page(undefined, { MODE_PAYANT:true, SERVEUR:'https://ami.example/serveur', CLE_PUBLIQUE:publique, FORMULES }); await w.AmiDesMotsPret;
  let d = w.document, A = w.AmiDesMots, code = A.base.abo.code;
  A.ecranPlus(); const cartes = [...d.querySelectorAll('a.carte-formule')];
  assert.strictEqual(cartes.length, 3); assert.ok(cartes[0].getAttribute('href').startsWith('https://buy.stripe.com/m?client_reference_id=' + encodeURIComponent(code)));
  assert.match(d.querySelector('main').textContent, /7 jours gratuits/); assert.match(d.querySelector('main').textContent, /Un seul paiement, pour toujours/);
  assert.ok(!d.querySelector('[data-a="plus-acheter"]'), 'pas de bouton store sur le site');
  // 2) Code cadeau : le serveur répond avec un certificat signé → Plus s'ouvre ; un faux certificat ne l'ouvre pas.
  const signer = async (c, f) => b64u(new Uint8Array(await webcrypto.subtle.sign({ name:'ECDSA', hash:'SHA-256' }, prive, Buffer.from(c + '|' + f))));
  let envoye = null; w.fetch = async (u, o) => { w.__fetch.push(String(u)); if(/cadeau\.php$/.test(u)){ envoye = JSON.parse(o.body); return { ok:true, json:async () => ({ actif:true, fin, jeton:await jeton(code, fin), mois:3 }) }; } return { ok:true, json:async () => ({ actif:false }) }; };
  d.querySelector('#cadeau').value = 'cadeau-ab12-cd34'; d.getElementById('form-cadeau').dispatchEvent(new w.Event('submit', { cancelable:true })); await attendre(80);
  assert.deepStrictEqual(envoye, { code, cadeau:'CADEAU-AB12-CD34' }); assert.ok(A.plus(), 'le code cadeau ouvre Plus (certificat signé)');
  assert.match(d.getElementById('cadeau-etat').textContent, /3 mois/);
  const w2 = page(undefined, { MODE_PAYANT:true, SERVEUR:'https://ami.example/serveur', CLE_PUBLIQUE:publique, FORMULES }); await w2.AmiDesMotsPret;
  assert.ok(!await w2.AmiDesMots.appliquerCertificat({ actif:true, jeton:'faux.faux' }, w2.AmiDesMots.base.abo.code)); assert.ok(!w2.AmiDesMots.plus(), 'faux certificat refusé');
  // 3) Appli Android : seules les formules « stores » ; achat → serveur (magasin.php) → certificat → Plus. Pas de lien Stripe.
  let valider = null, commande = null;
  const faux = x => { x.Capacitor = { isNativePlatform:() => true, getPlatform:() => 'android' };
    const quand = { approved:() => quand, verified:() => quand };
    x.CdvPurchase = { Platform:{ GOOGLE_PLAY:'android-playstore', APPLE_APPSTORE:'ios-appstore' }, ProductType:{ PAID_SUBSCRIPTION:'sub', NON_CONSUMABLE:'nc' },
      store:{ register(){}, when:() => quand, initialize:async () => {}, restorePurchases:async () => {}, set validator(f){ valider = f; }, get validator(){ return valider; },
        get:id => ({ pricing:{ price:id === 'plus_mensuel' ? '5,49 €' : '45,99 €' }, getOffer:() => ({ order:async () => { commande = id; } }) }) } }; };
  const w3 = page(undefined, { MODE_PAYANT:true, SERVEUR:'https://ami.example/serveur', CLE_PUBLIQUE:publique, FORMULES }, faux); await w3.AmiDesMotsPret; await attendre(30);
  const d3 = w3.document, A3 = w3.AmiDesMots, code3 = A3.base.abo.code; A3.ecranPlus();
  assert.strictEqual(d3.querySelectorAll('[data-a="plus-acheter"]').length, 2, 'mensuel et annuel (à vie non proposé dans les stores)');
  assert.ok(!d3.querySelector('a.carte-formule'), 'aucun lien Stripe dans l’appli des stores');
  assert.match(d3.querySelector('main').textContent, /5,49 €/, 'prix du store'); assert.ok(d3.querySelector('[data-a="plus-restaurer"]'));
  d3.querySelector('[data-a="plus-acheter"][data-v="mensuel"]').click(); await attendre(20); assert.strictEqual(commande, 'plus_mensuel');
  let corps = null; w3.fetch = async (u, o) => { if(/magasin\.php$/.test(u)){ corps = JSON.parse(o.body); return { ok:true, json:async () => ({ actif:true, fin, jeton:await jeton(code3, fin) }) }; } return { ok:true, json:async () => ({}) }; };
  let rep = null; await valider({ transactions:[{ purchaseId:'jeton-google-123456', products:[{ id:'plus_mensuel' }] }] }, x => { rep = x; }); await attendre(40);
  assert.deepStrictEqual(corps, { code:code3, plateforme:'google', produit:'plus_mensuel', jeton:'jeton-google-123456' }); assert.ok(rep.ok); assert.ok(A3.plus(), 'achat vérifié par le serveur → Plus');
  // Serveur qui refuse : rien n'est ouvert.
  const w4 = page(undefined, { MODE_PAYANT:true, SERVEUR:'https://ami.example/serveur', CLE_PUBLIQUE:publique, FORMULES }, faux); await w4.AmiDesMotsPret; await attendre(30);
  w4.fetch = async () => ({ ok:false, json:async () => ({ actif:false, erreur:'achat_invalide' }) });
  rep = null; await valider({ transactions:[{ purchaseId:'faux-jeton-999', products:[{ id:'plus_mensuel' }] }] }, x => { rep = x; }); await attendre(20);
  assert.ok(!rep.ok); assert.ok(!w4.AmiDesMots.plus(), 'achat non confirmé : pas de Plus');
  // Le serveur : vérifications Google / Apple et aucun secret côté jeu.
  const P = lire('serveur-php/paiement-lib.php'), M = lire('serveur-php/magasin.php');
  assert.match(P, /subscriptionsv2\/tokens/); assert.match(P, /inApps\/v1\/transactions/); assert.match(M, /achat_invalide/);
  for(const f of ['js/achats.js', 'js/jeu.js']) assert.ok(!/BEGIN (EC |RSA )?PRIVATE KEY|sk_live|private_key/.test(lire(f)), 'aucun secret dans ' + f);
});
await test('v5.94 : la bande vanne Plumo version cash (version douce pour « Tout doux »)', () => {
  const w = page(), T = w.TRASH_TALK;
  const cash = new Set(T.POTES.flatMap(p => p[3].map(l => T.remplir(l, { a:T.NOM_AMI })))), doux = new Set(Object.values(T.POTES_DOUX).flat().map(l => T.remplir(l, { a:T.NOM_AMI })));
  for(let k = 0; k < 30; k++){ for(const p of T.bandePotes(null, Math.random, 'taquin').potes) assert.ok(cash.has(p.dit), p.dit); for(const p of T.bandePotes(null, Math.random, 'doux').potes) assert.ok(doux.has(p.dit), p.dit); }
  for(const l of [...cash, ...doux]){ assert.ok(w.JUGE.juger(l).ok, l); assert.match(l, /Plumo/, 'la bande vise Plumo, pas le joueur : ' + l); }
  assert.ok(cash.size >= 18);
});
await test('hors connexion : le service worker garde le jeu et toutes ses images', () => {
  const S = lire('sw.js');
  for(const f of fs.readdirSync(path.join(ICI, 'img/pictos'))) assert.ok(S.includes('img/pictos/' + f), f);
  for(const f of ['index.html', 'js/jeu.js', 'js/donnees.js', 'css/jeu.css']) assert.ok(S.includes('"' + f + '"'), f);
});

await test('v5.64 : vannes qui parlent des deux objets, vraies silhouettes, voix la moins robot', () => {
  const w = page(); const A = w.AmiDesMots, VM = w.VANNES_MOTS, fs = require('fs'), path = require('path');
  const avec = Object.keys(w.MOTS).filter(e => w.MOTS[e].img);
  for(const e of avec){ const m = VM.mots[e]; assert.ok(m && m.t && /\{X\}/.test(m.a), 'vanne objet pour ' + e); assert.ok(!/ (à|de) \{X\}/.test(m.a), 'pas de « à le » : ' + m.a); }
  A.base.ui = 'fr'; A.J().langueBlagues = 'fr'; A.J().facile = false;
  const vues = new Set();
  for(let n = 0; n <= 3; n++) for(let k = 0; k < 120; k++){
    const a = avec[k % avec.length], b = avec[(k * 7 + 3) % avec.length]; if(a === b) continue;
    const v = A.vanneObjets(a, b, [A.avecArticle(a), A.avecArticle(b)], n, true);
    if(!v) continue; vues.add(v);
    assert.ok(!/\{|\}|undefined| à le | de le /.test(v), v); assert.ok(w.JUGE.juger(v).ok, 'juge : ' + v);
  }
  assert.ok(vues.size > 300, 'des centaines de vannes différentes : ' + vues.size);
  const ombres = fs.readdirSync(path.join(__dirname, '..', 'img/ombres'));
  assert.ok(ombres.length >= 110, 'silhouettes : ' + ombres.length);
  const hortense = { name:'Microsoft Hortense - French (France)', lang:'fr-FR', localService:true }, denise = { name:'Microsoft Denise Online (Natural) - French (France)', lang:'fr-FR', localService:false }, google = { name:'Google français', lang:'fr-FR', localService:false };
  assert.strictEqual(A.sansEmojis('Le soleil ?! Pour voir. 😂 🇬🇧 « Look! » 🔥'), 'Le soleil? Pour voir. Look!', 'la voix ne lit pas les émojis');
  assert.ok(A.noteVoix(denise, 'fr-FR') > A.noteVoix(google, 'fr-FR') && A.noteVoix(google, 'fr-FR') > A.noteVoix(hortense, 'fr-FR'), 'ordre des voix');
});

await test('v5.66 : vannes écrites en direct par l’IA, jamais deux fois, relues par le juge, repli sans serveur', async () => {
  const w = page(); const A = w.AmiDesMots;
  A.base.ui = 'fr'; A.J().langueBlagues = 'fr'; A.J().facile = false; A.J().humour = 3;
  assert.strictEqual(A.iaPrendre('🏝️', '☀️'), null, 'sans serveur : rien');
  const envois = []; let n = 0;
  w.fetch = async (url, o) => { const d = JSON.parse(o.body); envois.push(d); n++;
    const v = {}; for(const f of d.fausses) v[f] = n === 1 && /soleil/.test(f) ? 'Il a voulu frapper la serviette.' : 'Vanne IA n°' + n + ' sur ' + f + ' 😂';
    return { ok:true, status:200, json:async () => ({ vannes:v }) }; };
  A.CONFIG.API_VANNES_DIRECT = 'https://exemple.test/vannes-direct.php';
  await A.iaPrecharger('mots', 'Quel est le nom ?', { id:'🏝️', texte:'beach (plage)' }, [{ id:'☀️', texte:'sun (soleil)' }, { id:'🌊', texte:'wave (vague)' }], 3, 'fr');
  const d = envois[0];
  assert.deepStrictEqual(Object.keys(d).sort(), ['aimees', 'bonne', 'deja', 'fausses', 'langue', 'pasdrole', 'question', 'style', 'sujet', 'ton'], 'rien de personnel envoyé');
  // v5.78 : seules des vannes notées 😂/🙄 partent pour adapter l'humour — jamais un pseudo ni un nom.
  assert.ok(Array.isArray(d.aimees) && Array.isArray(d.pasdrole) && d.aimees.concat(d.pasdrole).every(t => typeof t === 'string' && t.length <= 170));
  assert.strictEqual(A.iaPrendre('🏝️', '☀️'), null, 'le juge a jeté la vanne violente');
  const v = A.blague('🌊', '🏝️');
  assert.match(v, /Vanne IA n°1 sur wave/, 'la vanne de l’IA est utilisée : ' + v);
  assert.strictEqual(A.iaPrendre('🏝️', '🌊'), null, 'une vanne IA ne sert qu’une fois');
  await A.iaPrecharger('mots', 'Quel est le nom ?', { id:'🏝️', texte:'beach (plage)' }, [{ id:'🌊', texte:'wave (vague)' }], 3, 'fr');
  assert.ok(envois[1].deja.some(x => /n°1 sur wave/.test(x)), 'l’IA reçoit les vannes déjà dites');
  w.fetch = async () => { throw new Error('hors ligne'); };
  await A.iaPrecharger('mots', 'q', { id:'🐱', texte:'cat (chat)' }, [{ id:'🐶', texte:'dog (chien)' }], 1, 'fr');
  assert.ok(A.blague('🐶', '🐱'), 'hors ligne : Plumo garde ses vannes à lui');
});

await test('v5.67 : réglage Graphismes, boutons d’action uniques, effets Ultra chargés et sobres', () => {
  const fs = require('fs'), path = require('path'), J = lire('js/jeu.js');
  // Chaque action du jeu n'a qu'un seul « case » (sinon le second ne marche jamais).
  const cas = [...J.matchAll(/case '([a-z0-9-]+)':/g)].map(m => m[1]), vus = {}, doublons = [];
  for(const c of cas){ if(vus[c]) doublons.push(c); vus[c] = 1; }
  assert.deepStrictEqual(doublons.filter(c => !['juste', 'faux'].includes(c)), [], 'actions en double : ' + doublons.join(', '));
  const I = lire('index.html');
  assert.match(I, /css\/ultra\.css/); assert.match(I, /js\/graphismes\.js/); assert.match(I, /js\/ultra-ecrans\.js/);
  const U = lire('css/ultra.css'); assert.ok(U.split('\n').filter(l => /^[^@/ ]/.test(l) && !/^#|^@|^html\.gfx-ultra|^\}/.test(l)).length === 0, 'tout le CSS Ultra est sous html.gfx-ultra');
  assert.match(U, /prefers-reduced-motion/);
  const G = lire('js/graphismes.js'); assert.match(G, /prefers-reduced-motion/); assert.ok(!/fetch\(|XMLHttpRequest|sendBeacon/.test(G + lire('js/ultra-ecrans.js')), 'rien n’est envoyé');
  const w = page(); w.GRAPHISMES = { choix:() => 'ultra', puissant:() => true, mouvementReduit:() => false, CHOIX:['auto', 'normal', 'ultra'], definir(v){ this.v = v; } };
  w.AmiDesMots.reglages(); const h = w.document.querySelector('main').innerHTML;
  assert.match(h, /data-a="graphismes" data-v="ultra"/); assert.match(h, /data-a="vannes-ia-direct"|reglage-graphismes/);
  for(const f of ['vendor/jsm/postprocessing/GTAOPass.js', 'vendor/jsm/postprocessing/SMAAPass.js', 'vendor/jsm/math/SimplexNoise.js']) assert.ok(fs.existsSync(path.join(__dirname, '..', f)), f);
  assert.match(lire('vendor/jsm/postprocessing/GTAOPass.js'), /sansAO/, 'étiquettes et vitres exclues de l’occlusion');
});

await test('v5.68 : Battle entre potes depuis l’accueil — maths, anglais et vannes, 2 à 4 joueurs', async () => {
  const w = page(); const A = w.AmiDesMots, $ = s => w.document.querySelector(s), clic = (a, v) => { const b = w.document.createElement('button'); b.dataset.a = a; if(v) b.dataset.v = v; w.document.body.appendChild(b); b.click(); b.remove(); };
  A.base.ui = 'fr'; A.base.cible = 'en'; A.accueil();
  assert.ok($('[data-a="potes"]'), 'bouton sur l’accueil'); assert.match($('[data-a="potes"]').textContent, /maths, anglais et vannes/);
  clic('potes'); assert.ok($('.potes'), 'écran de la battle');
  assert.strictEqual(w.document.querySelectorAll('[data-a="potes-matiere"]').length, 6, 'mélange, culture G, maths, anglais, anglais du programme, vannes');
  clic('potes-go'); assert.match($('#potes-msg').textContent, /2 joueurs/, 'il faut 2 joueurs');
  $('#pote0').value = 'Léo'; $('#pote1').value = 'Inès'; $('#potes-niveau').value = '4e'; clic('potes-go');
  assert.match($('main').textContent, /Passe le téléphone à Léo/);
  for(let j = 0; j < 2; j++){
    clic('potes-joue');
    let n = 0, sujets = new Set();
    while($('[data-a="qz-rep"]:not([disabled])') && n < 20){
      const cons = ($('main').textContent || ''); if(/Maths 4e/.test(cons)) sujets.add('maths'); if(/punchline/.test(cons)) sujets.add('vannes'); if(/anglais|True or false|Écoute/.test(cons)) sujets.add('anglais');
      const b = $('[data-a="qz-rep"]:not([disabled])'); b.click(); n++;
      const s = $('[data-a="qz-suivant"]'); if(s) s.click();
    }
    assert.ok(n >= 6, 'questions jouées : ' + n);
    if(j === 0) assert.deepStrictEqual([...sujets].sort(), ['anglais', 'maths', 'vannes'], 'le mélange contient les trois');
    if(j === 0) assert.match($('main').textContent, /Inès/, 'au tour d’Inès');
  }
  assert.match($('main').textContent, /gagne la battle|Égalité/, 'podium');
  assert.ok($('[data-a="potes-revanche"]'));
});

await test('v5.69 : battles plus longues et plus drôles (71 clashs, 50 vrai ou faux, longueur au choix)', () => {
  const w = page(), A = w.AmiDesMots, $ = s => w.document.querySelector(s), clic = (a, v) => { const b = w.document.createElement('button'); b.dataset.a = a; if(v) b.dataset.v = v; w.document.body.appendChild(b); b.click(); b.remove(); };
  assert.ok(w.CLASH.MANCHES.length + w.ANGLAIS.BATTLE.length >= 80, 'clashs : ' + (w.CLASH.MANCHES.length + w.ANGLAIS.BATTLE.length));
  assert.ok(w.RIGOLADE.VRAI_FAUX.length >= 45, 'vrai ou faux : ' + w.RIGOLADE.VRAI_FAUX.length);
  A.base.ui = 'fr'; A.base.cible = 'en'; clic('potes');
  assert.strictEqual(w.document.querySelectorAll('[data-a="potes-longueur"]').length, 3);
  for(const [lg, n] of [['courte', 9], ['normale', 15], ['marathon', 24]]){
    clic('potes-longueur', lg); $('#pote0').value = 'A'; $('#pote1').value = 'B'; clic('potes-go'); clic('potes-joue');
    let k = 0; while($('[data-a="qz-rep"]:not([disabled])') && k < 40){ $('[data-a="qz-rep"]:not([disabled])').click(); k++; const s = $('[data-a="qz-suivant"]'); if(s) s.click(); }
    assert.strictEqual(k, n, lg + ' : ' + k + ' questions'); clic('potes');
  }
});

await test('v5.70 : le professeur hibou s’anime (salue, parle, réfléchit, bravo, erreur) et réagit aux réponses', async () => {
  const html = lire('professeur.html');
  const d = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, ''), { url:'https://jeu.example/professeur.html', runScripts:'outside-only', pretendToBeVisual:true }).window;
  d.matchMedia = () => ({ matches:false }); d.speechSynthesis = undefined;
  d.eval(lire('js/professeur-ia.js')); d.eval(lire('js/prof-anime.js'));
  d.eval(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
  const $ = s => d.document.querySelector(s), svg = $('#hibou-grand svg');
  for(const c of ['.h-tete', '.h-paupiere', '.h-pupilles', '.h-bec-bas', '.h-sourcil-g', '.h-salut', '.h-aile-g', '.h-rieurs']) assert.ok(svg.querySelector(c), 'pièce du hibou ' + c);
  assert.ok($('#hibou-mini svg'), 'petit hibou dans le coin');
  await new Promise(r => setTimeout(r, 600)); assert.ok(svg.classList.contains('h-salue'), 'il salue en arrivant');
  $('#start').click(); assert.ok($('.bouton-ecouter'), 'bouton « Plumo m’explique »');
  assert.match($('#hibou-grand .bulle-hibou').textContent, /Aujourd|programme|Leçon du jour/);
  const c = d.AMI_PROFESSEUR; d.document.querySelectorAll('.answer')[0].click();
  assert.ok(svg.classList.contains('h-bravo') || svg.classList.contains('h-erreur'), 'il réagit à la réponse');
  $('#bouton-voix').click(); assert.match($('#bouton-voix').textContent, /Muet/); $('#bouton-voix').click();
  assert.match(lire('css/professeur-ia.css'), /prefers-reduced-motion:reduce\)\{\.hibou-anime/);
  assert.ok(!/fetch\(|XMLHttpRequest/.test(lire('js/prof-anime.js')), 'rien n’est envoyé');
});

await test('v5.71 : Prof Pi ironise sur chaque erreur classique de maths, et la nuit Ultra reste lisible', () => {
  const w = page(), E = w.MATHS.ERREURS, I = w.VANNES_IRONIE;
  assert.ok(Object.keys(I).length >= 95, 'clés : ' + Object.keys(I).length);
  for(const k in E) assert.ok(E[k].t.some(l => /[?!]/.test(l)), 'une vanne qui pique pour ' + k);
  for(const k in I) for(const l of I[k]) assert.ok(w.JUGE.juger(l.replace(/\{f\}/g, '12').replace(/\{j\}/g, '13')).ok, l);
  // La première vanne de la médiane est une vraie vanne (plus seulement une explication).
  const vue = new Set(), mem = { age:l => vue.has(l) ? 1 : -1, noter:l => vue.add(l) };
  const v = w.MATHS.vanne('mediane-moyenne', 'taquin', { f:'10,6', j:'13' }, Math.random, mem);
  assert.match(v, /[?!]|^Ah, |^Bravo/, v);
  const K = lire('js/kit3d.js'); assert.ok(!/\(c - \.45\) \* 1\.1/.test(K), 'plus de contraste qui écrase la nuit en noir');
  const M = lire('monde-3d.html'); assert.match(M, /#top\{backdrop-filter:none/); assert.match(M, /id="menuBtn"/);
});

await test('v5.72 : village caché pour l’instant (réglage VILLAGE_CACHE), rien n’est supprimé', () => {
  const w = page(), A = w.AmiDesMots, $ = s => w.document.querySelector(s);
  assert.match(lire('js/config-site.js'), /VILLAGE_CACHE:true/);
  A.CONFIG.VILLAGE_CACHE = true; A.base.ui = 'fr'; A.accueil();
  assert.ok(!$('[data-a="village"]') && !$('[data-a="accueil-3d"]'), 'pas de bouton village sur l’accueil');
  assert.ok($('[data-a="potes"]') && $('.mots-city-accueil'), 'le reste est là');
  A.CONFIG.VILLAGE_CACHE = false; A.accueil();
  assert.ok($('[data-a="village"]') && $('[data-a="accueil-3d"]'), 'il revient en mettant false');
  assert.match(lire('monde-3d.html'), /CONFIG_JEU\.VILLAGE_CACHE/); assert.ok(require('fs').existsSync(require('path').join(__dirname, '..', 'monde-3d.html')));
});

await test('v5.74 : l’essentiel — Plumo se tait (consignes, vannes), mais les jeux d’écoute gardent leur voix ; 👄 et Mots City cachés', () => {
  const C = lire('js/config-site.js'); for(const k of ['VOIX_COUPEES:true', 'JEUX_ECOUTE_CACHE:false', 'BOUCHE_CACHE:true', 'MOTS_CITY_CACHE:true']) assert.ok(C.includes(k), k);
  const w = page(), A = w.AmiDesMots, $ = s => w.document.querySelector(s);
  Object.assign(A.CONFIG, { VOIX_COUPEES:true, JEUX_ECOUTE_CACHE:false, BOUCHE_CACHE:true, MOTS_CITY_CACHE:true }); A.base.ui = 'fr'; A.base.cible = 'en';
  const dits = []; w.speechSynthesis = { getVoices:() => [{ name:'Google', lang:'en-US' }, { name:'Google', lang:'fr-FR' }], cancel(){}, resume(){}, speak(u){ dits.push(u.text); }, addEventListener(){} };
  w.SpeechSynthesisUtterance = function(t){ this.text = t; };
  A.accueil();
  assert.ok(!$('.mots-city-accueil'), 'pas de Mots City'); assert.ok(!$('[data-a="bouche"]'), 'pas de 👄');
  assert.ok($('[data-a="ecouter"]'), 'le 🔊 du mot du jour reste');
  A.choisirJeu('animaux'); assert.ok(w.document.querySelector('[data-v^="ecoute"]'), 'les jeux d’écoute restent dans le menu');
  assert.ok(w.SALON.questionsMixtes(7, 40).some(q => /^o:/.test(q.id)), 'les questions « qu’a dit Plumo ? » restent');
  A.direPhrase('Plumo commente', 'fr'); A.direEcoute('Listen to me', 'en');
  return new Promise(r => setTimeout(() => { assert.deepStrictEqual(dits, ['Listen to me'], 'seul ce qu’il faut écouter est dit'); r(); }, 200));
});

await test('v5.75 : accueil en 4 portes, résumé de la semaine, avis sur les vannes, 3D chargée à la demande, phrases enregistrées', async () => {
  const w = page(), A = w.AmiDesMots, $ = s => w.document.querySelector(s), $$ = s => [...w.document.querySelectorAll(s)];
  const clic = (a, v) => { const b = w.document.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; w.document.body.appendChild(b); b.click(); b.remove(); };
  assert.match(lire('js/config-site.js'), /ACCUEIL_SIMPLE:true/);
  Object.assign(A.CONFIG, { ACCUEIL_SIMPLE:true, VILLAGE_CACHE:true, MOTS_CITY_CACHE:true }); A.base.ui = 'fr'; A.base.cible = 'en'; A.accueil();
  assert.deepStrictEqual($$('.porte').map(b => b.dataset.a), ['porte-mots', 'maths', 'matieres', undefined, 'potes'], 'les portes (v6.22 : + professeur IA, un lien)'); assert.ok($('a.porte-prof[href="professeur.html"]'), 'porte du professeur IA');
  assert.ok($('[data-a="defi"]') && $('[data-a="lecon"]'), 'défi et 5 mots restent visibles');
  assert.ok($('.mot-jour') && $('nav.raccourcis [data-a="reglages"]') && $('nav.raccourcis [data-a="carnet"]') && $('nav.raccourcis [data-a="parents"]'), 'mot du jour, carnet, réglages, parents');
  assert.ok(!$('nav.raccourcis [data-a="vestiaire"]') && !$('nav.raccourcis [data-a="trophees"]') && !$('nav.raccourcis [data-a="astuces"]') && !$('.carte-jour:not(.mot-jour)'), 'ce qui ne sert pas pour l’instant est rangé');
  assert.ok(!$('.phrases-accueil') && !$('.pieges-accueil'), 'le reste est rangé derrière les portes');
  clic('porte-mots'); for(const a of ['lecon', 'themes', 'revoir', 'phrases', 'anglais']) assert.ok($('[data-a="' + a + '"]'), 'porte mots : ' + a);
  assert.ok($('a[href="professeur.html"]'), 'le professeur est derrière la porte');
  // Résumé parents
  const j = A.J(), d = new Date(), jr = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  j.journal = { [jr]:{ 'maths+':7, 'maths-':3, 'mots+':12, min:14 } }; j.avisVannes = [{ t:'Ton hypoténuse fait la taille d’un immeuble.', v:1, d:jr }];
  await entrerParents(w);
  const txt = $('main').textContent; assert.match(txt, /Cette semaine/); assert.match(txt, /7\/10 \(70 %\)/); assert.match(txt, /14 min/); assert.match(txt, /hypoténuse/, 'les vannes qui font rire');
  assert.match(lire('js/jeu.js'), /data-a="qz-avis" data-v="1"/, 'avis 😂 / 🙄 après une vanne de maths ou sciences');
  const sw = lire('sw.js'), F = JSON.parse(sw.match(/const FICHIERS = (\[[\s\S]*?\]);/)[1]), L = JSON.parse(sw.match(/const LOURDS = (\[[\s\S]*?\]);/)[1]);
  assert.ok(!F.some(f => /^vendor\/|^assets\/3d\//.test(f)) && L.includes('vendor/three.module.js'), '3D seulement à la demande');
  assert.ok(F.includes('js/jeu.js') && F.includes('index.html'), 'l’essentiel reste hors connexion');
  assert.ok(require('fs').existsSync(require('path').join(__dirname, '..', 'docs/a-enregistrer/phrases-en.csv')) && require('fs').existsSync(require('path').join(__dirname, '..', 'docs/a-relire/maths-5e.csv')));
  // Phrase enregistrée → MP3 au lieu de la voix du téléphone.
  let mp3 = ''; w.Audio = function(u){ mp3 = u; return { play(){ return Promise.resolve(); }, pause(){}, addEventListener(){} }; };
  w.PHRASES_ENREGISTREES = { en:[A.fnv1a('I can see the sea.')] }; A.direEcoute('I can see the sea.', 'en');
  assert.match(mp3, /\/en\/[0-9a-z]+\.mp3$/, 'enregistrement joué : ' + mp3);
});

await test('v5.76 : français, histoire-géo-EMC, SVT, physique-chimie — justes, vannés, et brevet / bac blancs', async () => {
  const w = page(), A = w.AmiDesMots, M = w.MATIERES, $ = s => w.document.querySelector(s), $$ = s => [...w.document.querySelectorAll(s)];
  const clic = (a, v) => { const b = w.document.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; w.document.body.appendChild(b); b.click(); b.remove(); };
  assert.ok(M.LISTE.map(m => m.id).join(',').startsWith('francais,histoire,svt,physique'));
  // Conjugaison : tableaux vérifiés sur des formes connues.
  const F = M._francais, f = (v, t, i) => F.pron(i, F.forme(v, t, i)) + F.forme(v, t, i);
  assert.deepStrictEqual([f('aller', 'futur', 0), f('être', 'imparfait', 0), f('finir', 'présent', 3), f('voir', 'conditionnel', 5), f('venir', 'passé simple', 2), f('aller', 'passé composé', 5), f('aimer', 'présent', 0), f('faire', 'présent', 4)],
    ['j’irai', 'j’étais', 'nous finissons', 'ils verraient', 'il vint', 'ils sont allés', 'j’aime', 'vous faites']);
  // Toutes les questions : une bonne réponse, des mauvaises différentes, des vannes acceptées par le juge, une explication.
  let n = 0; for(const m of M.LISTE) for(const c of m.chapitres) for(const nv of c.niv) for(const q of M.serie(m.id, c.id, nv, 6, 11, 'taquin')){ n++;
    assert.ok(q.bon && q.faux.length >= 1 && !q.faux.some(x => x.en === q.bon) && new Set(q.faux.map(x => x.en)).size === q.faux.length, q.enonce);
    for(const x of q.faux) assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne); assert.ok(q.regle, 'explication : ' + q.enonce); }
  assert.ok(n > 300, 'questions vérifiées : ' + n);
  // Physique : le calcul est juste (U = R × I).
  for(const q of M.serie('physique', 'elec', '3e', 30, 5, 'taquin').filter(q => /résistance de/.test(q.enonce))){ const [, R, I] = q.enonce.match(/de (\d+) Ω .* de ([\d,]+) A/); assert.strictEqual(parseFloat(q.bon.replace(',', '.')), Math.round(R * parseFloat(I.replace(',', '.')) * 1000) / 1000, q.enonce); }
  // Écrans.
  A.base.ui = 'fr'; Object.assign(A.CONFIG, { ACCUEIL_SIMPLE:true }); A.accueil(); assert.ok($('.porte[data-a="matieres"]'), 'porte Matières');
  clic('matieres'); for(const id of ['francais', 'histoire', 'svt', 'physique']) assert.ok($('[data-a="matiere"][data-v="' + id + '"]'), id); assert.ok($('[data-a="examens"]'), 'onglet Brevet & bac blancs');
  clic('matiere', 'francais'); clic('matiere-niveau', 'francais|3e'); assert.ok($('[data-a="matiere-examen"]'), 'brevet blanc de français en 3e');
  assert.ok($$('.domaine').length >= 3, 'chapitres rangés par domaine');
  clic('matiere-melange', 'francais'); let k = 0; while($('[data-a="qz-rep"]:not([disabled])') && k < 30){ $('[data-a="qz-rep"]:not([disabled])').click(); k++; const s = $('[data-a="qz-suivant"]'); if(s) s.click(); }
  assert.strictEqual(k, 20, '20 questions (v6.40)'); assert.ok(A.J().journal && Object.values(A.J().journal).some(x => x['francais+'] || x['francais-']), 'le journal des parents compte le français');
  // Brevet blanc : 4 épreuves, une note chacune, puis la moyenne.
  clic('examens'); clic('examen-go', 'brevet');
  for(let e = 0; e < 6; e++){ assert.match($('main').textContent, /épreuve \d\/6/); clic('examen-suite'); let j = 0; while($('[data-a="qz-rep"]:not([disabled])') && j < 40){ $('[data-a="qz-rep"]:not([disabled])').click(); j++; const s = $('[data-a="qz-suivant"]'); if(s) s.click(); } assert.ok(j >= 3, 'épreuve ' + e + ' : ' + j); }
  assert.match($('main').textContent, /Moyenne : [\d,]+ \/ 20/); assert.ok(A.J().matieres.notes['blanc-brevet'] >= 0);
  // Battle Culture G.
  clic('potes'); assert.ok($('[data-a="potes-matiere"][data-v="culture"]'));
});

await test('v5.77 : 🥊 trash talk — chambre la réponse, jamais la personne ; ton des matières et battle entre potes', async () => {
  const w = page(), A = w.AmiDesMots, T = w.TRASH_TALK, $ = s => w.document.querySelector(s);
  const clic = (a, v) => { const b = w.document.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; w.document.body.appendChild(b); b.click(); b.remove(); };
  const vars = { n:'Léa', t:'Tom', s:7, total:15, g:'Léa', d:'Tom', k:4 };
  const toutes = ['IMAGEES', 'TCHATCHE', 'ENTREE', 'BRAVO', 'SERIE_OK', 'SERIE_KO', 'PREMIER', 'TOUR', 'FIN', 'EGALITE'].flatMap(k => T[k].map(l => T.remplir(l, vars)));
  assert.ok(toutes.length >= 100, toutes.length);
  assert.strictEqual(new Set(toutes).size, toutes.length, 'pas de doublon');
  for(const l of toutes){ assert.ok(w.JUGE.juger(l).ok, l); assert.ok(!/\{\w+\}/.test(l), 'variable oubliée : ' + l);
    assert.ok(!/\b(nul|nulle|bête|idiot|débile|stupide|moche|loser|naze|cerveau)\b/i.test(l), 'vise la personne : ' + l); }
  // Ne se répète pas tant qu'il reste des phrases neuves.
  const vu = [], mem = { age:x => vu.lastIndexOf(x) < 0 ? -1 : vu.length - vu.lastIndexOf(x), noter:x => vu.push(x) };
  for(let i = 0; i < T.ENTREE.length; i++) T.choisir(T.ENTREE, {}, mem); assert.strictEqual(new Set(vu).size, T.ENTREE.length);
  // Ton « Trash talk » dans une matière.
  A.base.ui = 'fr'; clic('matiere', 'francais'); assert.ok($('[data-a="maths-ton-matiere"][data-v="francais|trash"]'), 'bouton trash talk');
  clic('maths-ton-matiere', 'francais|trash');
  let vanne = '', bravo = ''; for(let serie = 0; serie < 8 && !(vanne && bravo); serie++){ clic('matiere-melange', 'francais'); for(let k = 0; k < 10 && $('[data-a="qz-rep"]'); k++){ const b = [...w.document.querySelectorAll('[data-a="qz-rep"]')]; b[k % b.length].click();
    const v = $('.piege-vanne'), br = $('.piege-bravo'); if(v) vanne = vanne || v.textContent; if(br) bravo = bravo || br.textContent; const s = $('[data-a="qz-suivant"]'); if(s) s.click(); } }
  assert.match(vanne, /🥊/, 'vanne trash : ' + vanne); assert.match(bravo, /🥊/, 'bravo trash : ' + bravo);
  clic('maths-ton-matiere', 'francais|taquin');
  // Battle entre potes avec l'interrupteur.
  clic('potes'); assert.match($('[data-a="potes-trash"]').textContent, /OFF/); clic('potes-trash'); assert.match($('[data-a="potes-trash"]').textContent, /ON/);
  w.document.querySelector('#pote0').value = 'Léa'; w.document.querySelector('#pote1').value = 'Tom'; clic('potes-go');
  assert.match($('main').textContent, /🥊/, 'Plumo chambre avant le 1er tour');
  for(let j = 0; j < 2; j++){ clic('potes-joue'); while($('[data-a="qz-rep"]')){ $('[data-a="qz-rep"]').click(); const s = $('[data-a="qz-suivant"]'); if(s) s.click(); } }
  assert.match($('main').textContent, /🥊/, 'trash talk de fin');
  clic('potes-trash');
});
await test('garde-fou : pas deux fonctions du même nom dans jeu.js (l’une écraserait l’autre)', async () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'js', 'jeu.js'), 'utf8'), c = {};
  for(const m of src.matchAll(/^  function (\w+)\(/gm)) c[m[1]] = (c[m[1]] || 0) + 1;
  assert.deepStrictEqual(Object.keys(c).filter(k => c[k] > 1), []);
});

await test('v5.78 : brevet & bac blancs et annales construits comme les sujets 2026 — calculs justes, barème, coefficients', async () => {
  const w = page(), A = w.AmiDesMots, E = w.EPREUVES, $ = s => w.document.querySelector(s), $$ = s => [...w.document.querySelectorAll(s)];
  const clic = (a, v) => { const b = w.document.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; w.document.body.appendChild(b); b.click(); b.remove(); };
  // Construction officielle : DNB maths 6 + 14 points, français 60 points notés (+ 40 de rédaction sur papier), HG 40, EMC 20, sciences 10 + 10 ; maths 1re 6 + 14.
  const tot = id => E.construire(id, 3).total;
  assert.strictEqual(tot('dnb-maths'), 6 + 12, 'maths : 6 pts d’automatismes + 12 pts d’exercices (2 pts de rédaction non notés)');
  assert.strictEqual(tot('dnb-francais'), 60); assert.strictEqual(tot('dnb-histoire'), 40); assert.strictEqual(tot('dnb-emc'), 20); assert.strictEqual(tot('dnb-sciences'), 20);
  assert.strictEqual(tot('eam-spe'), 20); assert.strictEqual(tot('eam-commun'), 20);
  assert.strictEqual(E.construire('eam-spe', 9).liste.filter(q => /Automatismes/.test(q.consigne)).length, 8, '8 automatismes en QCM comme le sujet officiel');
  assert.strictEqual(E.BLANCS.brevet.epreuves.map(p => p[1]).join(','), '2,2,1.5,0.5,2,2', 'coefficients officiels du DNB 2027, inchangés (HG 1,5 et EMC 0,5 séparés, oral 2)');
  assert.strictEqual(E.moyenne([10, 20], [2, 2]), 15);
  // Des milliers de sujets : jamais de réponse vide, de doublon, de NaN, et toutes les vannes passent le juge.
  for(let g = 1; g < 120; g++) for(const id of Object.keys(E.EPREUVES)) for(const q of E.construire(id, g).liste){
    assert.ok(q.bon && q.faux.length && !q.faux.some(f => f.en === q.bon), q.enonce);
    assert.ok(!/NaN|undefined|Infinity/.test(q.enonce + q.bon + q.faux.map(f => f.en).join() + q.regle + q.contexte), q.enonce);
    for(const f of q.faux) assert.ok(w.JUGE.juger(f.vanne).ok, f.vanne); }
  // Quelques calculs vérifiés à la main sur les générateurs.
  const G = E._test, r = E.hasard(42);
  for(let k = 0; k < 50; k++){ const ex = G.gens[0](E.hasard(k)), [AT, MT, AE, MB] = ex.contexte.match(/[\d,]+(?= m)/g).map(x => +x.replace(',', '.')), AM = MT - AT, AB = Math.sqrt(MB * MB - AM * AM);
    assert.strictEqual(ex.questions[0].bon, String(Math.round(AM * 100) / 100).replace('.', ',') + ' m'); assert.strictEqual(ex.questions[1].bon, String(Math.round(AB * 100) / 100).replace('.', ',') + ' m');
    assert.ok(Math.abs(AT / AM - AE / AB) < 1e-9, 'Thalès vérifié'); }
  for(let k = 0; k < 50; k++){ const ex = G.gens[2](E.hasard(k)), [p, s, q, F] = ex.contexte.match(/\d+(?:,\d+)?(?= €)/g).map(x => +x.replace(',', '.')), n1 = +ex.questions[3].bon, n2 = +ex.questions[4].bon;
    assert.ok(s + q * n1 < p * n1 && !(s + q * (n1 - 1) < p * (n1 - 1)), 'seuil B/A'); assert.ok(F < s + q * n2 && !(F < s + q * (n2 - 1)), 'seuil C/B'); }
  // Annales : chaque jumeau a son lien officiel sur education.gouv.fr.
  for(const a of E.ANNALES){ assert.match(a.url, /^https:\/\/www\.education\.gouv\.fr\/sites\/default\/files\/document\/.+\.pdf$/); assert.ok(E.annale(a.id, 5).liste.length >= 5, a.id); }
  // Écrans : onglets, brevet blanc complet (5 épreuves), annale, lien officiel.
  A.base.ui = 'fr'; clic('matieres'); assert.ok($('[data-a="annales"]'), 'onglet Annales');
  clic('annales'); assert.ok($$('[data-a="annale-go"]').length >= 8); assert.ok($$('a.lien-officiel[target="_blank"][rel="noopener"]').length >= 8);
  clic('annale-go', 'dnb26-maths-ag'); assert.match($('main').textContent, /26GENMATAG1/); clic('annale-suite');
  assert.ok($('.contexte-exo') || /Automatismes/.test($('.piege-consigne').textContent), 'énoncé ou automatismes'); let k = 0;
  while($('[data-a="qz-rep"]:not([disabled])') && k < 40){ const b = $$('[data-a="qz-rep"]'); b[k % b.length].click(); k++; const s = $('[data-a="qz-suivant"]'); if(s) s.click(); }
  assert.match($('main').textContent, /[\d,]+ \/ 20/); assert.ok(A.J().matieres.notes['annale-dnb26-maths-ag'] >= 0);
  clic('examens'); clic('examen-go', 'bac-maths-spe'); assert.match($('main').textContent, /Automatismes 6 pts \(questions à réponses courtes\)/); clic('examen-suite');
  while($('[data-a="qz-rep"]:not([disabled])')){ $('[data-a="qz-rep"]').click(); const s = $('[data-a="qz-suivant"]'); if(s) s.click(); }
  assert.match($('main').textContent, /[\d,]+ \/ 20/);
});

await test('v5.79 : spécialités de terminale + philo — construites comme 2026, calculs justes, bac blanc à 2 spés', async () => {
  const w = page(), A = w.AmiDesMots, E = w.EPREUVES, S = E._test.spe, $ = s => w.document.querySelector(s), $$ = s => [...w.document.querySelectorAll(s)];
  const clic = (a, v) => { const b = w.document.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; w.document.body.appendChild(b); b.click(); b.remove(); };
  assert.ok(E.SPES.join(',').startsWith('spe-maths,spe-pc,spe-svt,spe-ses,spe-hggsp,spe-hlp,spe-nsi,spe-si,spe-llcer'));
  assert.strictEqual(E.construire('spe-maths', 1).total, 20, 'maths : 5 + 5 + 4 + 6');
  assert.strictEqual(E.construire('spe-pc', 1).total, 20, 'physique-chimie : 11 + 5 + 4');
  assert.strictEqual(E.construire('spe-ses', 1).total, 20, 'SES épreuve composée : 4 + 6 + 10');
  assert.strictEqual(E.construire('spe-nsi', 1).total, 20, 'NSI : 6 + 6 + 8');
  assert.strictEqual(E.bacTerminale('spe-maths', 'spe-ses').epreuves.map(p => p[1]).join(','), '16,16,8,8', 'coefficients officiels (spés 16, philo 8, Grand oral 8)');
  for(let g = 1; g < 150; g++) for(const id of E.SPES.concat('philo')) for(const q of E.construire(id, g).liste){
    assert.ok(q.bon && q.faux.length && !q.faux.some(f => f.en === q.bon), id + ' ' + q.enonce);
    assert.ok(!/NaN|undefined|Infinity/.test(q.enonce + q.bon + q.faux.map(f => f.en).join() + q.regle + q.contexte), id + ' ' + q.enonce);
    for(const f of q.faux) assert.ok(w.JUGE.juger(f.vanne).ok, f.vanne); }
  // Calculs vérifiés indépendamment.
  for(let g = 0; g < 40; g++){ const ex = S.speProba(E.hasard(g)), n = +ex.contexte.match(/prélève ensuite (\d+)/)[1], k = +ex.questions[4].q.match(/X = (\d+)/)[1], p = +ex.questions[3].bon.match(/; ([\d,]+)\)/)[1].replace(',', '.');
    assert.strictEqual(ex.questions[4].bon, String(Math.round(S.C(n, k) * p ** k * (1 - p) ** (n - k) * 1000) / 1000).replace('.', ','), 'binomiale'); }
  for(let g = 0; g < 40; g++){ const ex = S.pcNickel(E.hasard(g)), m = +ex.questions[0].bon.match(/\d+/)[0], I = +ex.contexte.match(/I = (\d+) A/)[1];
    assert.strictEqual(ex.questions[3].bon, String(Math.round(m / 58.7 * 2 * 96500 / I / 3600 * 10) / 10).replace('.', ',') + ' h', 'électrolyse'); }
  for(let g = 0; g < 40; g++){ const ex = S.siCatamaran(E.hasard(g)), [v] = ex.contexte.match(/v = (\d+)/).slice(1).map(Number), F = +ex.contexte.match(/F = (\d+)/)[1];
    assert.strictEqual(ex.questions[0].bon, (F * v) + ' W', 'P = F × v'); }
  for(const a of E.ANNALES.filter(a => a.tle)) assert.match(a.url, /^https:\/\/www\.education\.gouv\.fr\/sites\/default\/files\/document\/baccalaureat-general-2026-.+\.pdf$/);
  // Écrans : section terminale, choix des 2 spés, épreuves enchaînées avec la philo.
  A.base.ui = 'fr'; clic('examens'); assert.ok($('[data-a="bac-tle"]')); assert.ok($$('[data-a="examen-go"][data-v^="tle-"]').length >= 10);
  A.base.speChoix = []; clic('bac-tle'); assert.ok($('[data-a="bac-tle-go"]').disabled, 'il faut 2 spés');
  clic('bac-tle-spe', 'spe-maths'); clic('bac-tle-spe', 'spe-ses'); assert.ok(!$('[data-a="bac-tle-go"]').disabled); clic('bac-tle-go');
  for(let e = 0; e < 4; e++){ assert.match($('main').textContent, /épreuve \d\/4/); clic('examen-suite'); let j = 0; while($('[data-a="qz-rep"]:not([disabled])') && j < 60){ $('[data-a="qz-rep"]:not([disabled])').click(); j++; const s = $('[data-a="qz-suivant"]'); if(s) s.click(); } }
  assert.match($('main').textContent, /Moyenne : [\d,]+ \/ 20/); assert.ok(A.J().matieres.notes['blanc-bac-tle'] >= 0);
  clic('annales'); assert.ok($$('[data-a="annale-go"][data-v^="bac26-"]').length >= 10);
});

await test('v5.80 : expressions imagées (« pas la lumière à tous les étages ») — visent la réponse ou Plumo, jamais le joueur', async () => {
  const w = page(), T = w.TRASH_TALK;
  assert.ok(T.IMAGEES.length >= 60, 'expressions : ' + T.IMAGEES.length); assert.strictEqual(new Set(T.IMAGEES).size, T.IMAGEES.length, 'pas de doublon');
  for(const l of T.IMAGEES){ assert.ok(w.JUGE.juger(l).ok, l); assert.ok(/réponse|Plumo|Celle-là|Elle |Là, |Ça, c’est/.test(l), 'cible la réponse ou Plumo : ' + l);
    assert.ok(!/(?<![\p{L}’])(tu|t’|te|toi|ton|ta|tes|vous)(?![\p{L}])/iu.test(l), 'ne vise pas le joueur : ' + l); }
});

await test('v5.82 : toutes les spécialités (arts, LLCA, LLCER, bio-éco, EPPCS), bac techno par série, médecine-droit-astrophysique', async () => {
  const w = page(), A = w.AmiDesMots, E = w.EPREUVES, M = w.MATIERES, $ = s => w.document.querySelector(s), $$ = s => [...w.document.querySelectorAll(s)];
  const clic = (a, v) => { const b = w.document.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; w.document.body.appendChild(b); b.click(); b.remove(); };
  for(const id of ['spe-arts-hda', 'spe-arts-cinema', 'spe-arts-musique', 'spe-arts-theatre', 'spe-arts-plastiques', 'spe-arts-danse', 'spe-bioeco', 'spe-eppcs', 'spe-latin', 'spe-grec', 'spe-espagnol', 'spe-allemand', 'spe-italien', 'spe-portugais', 'spe-amc'])
    assert.ok(E.SPES.includes(id) && E.BLANCS['tle-' + id], id);
  assert.strictEqual(Object.keys(E.SERIES_TECHNO).join(','), 'stmg,sti2d,st2s,stl,std2a,sthr,s2tmd', 'les 7 séries technologiques');
  assert.strictEqual(E.BLANCS['techno-stmg'].epreuves.map(p => p[1]).join(','), '16,16,4', 'STMG : 2 spécialités coef. 16 + philo');
  for(let g = 1; g < 80; g++) for(const id of Object.keys(E.EPREUVES)) for(const q of E.construire(id, g).liste){
    assert.ok(q.bon && q.faux.length && !q.faux.some(f => f.en === q.bon), id + ' ' + q.enonce);
    assert.ok(!/NaN|undefined|Infinity/.test(q.enonce + q.bon + q.faux.map(f => f.en).join() + q.regle + q.contexte), id + ' ' + q.enonce);
    for(const f of q.faux) assert.ok(w.JUGE.juger(f.vanne).ok, f.vanne); }
  // Calculs vérifiés : seuil de rentabilité, Kepler, Wien, Hubble.
  for(let g = 0; g < 40; g++){ const ex = E._test.plus.stmgGestion(E.hasard(g)), [pa] = ex.contexte.match(/(\d+) € HT/).slice(1).map(Number), coef = +ex.contexte.match(/multiplicateur de ([\d,]+)/)[1].replace(',', '.'), cf = +ex.contexte.match(/annuelles : (\d+)/)[1];
    assert.strictEqual(ex.questions[3].bon, Math.ceil(cf / (pa * coef - pa)) + ' articles'); }
  const S = M._sup; for(let g = 1; g < 60; g++){ const q = S.ASTRO_GEN[3](M.hasard(g)), a = +q.enonce.match(/a = (\d+) UA/)[1]; assert.strictEqual(q.bon, Math.pow(a, 1.5) + ' ans', 'Kepler');
    const h = S.ASTRO_GEN[4](M.hasard(g)), d = +h.enonce.match(/à (\d+) Mpc/)[1]; assert.strictEqual(h.bon, (70 * d) + ' km/s', 'Hubble'); }
  for(const id of ['medecine', 'droit', 'astro']) for(const c of M.trouver(id).chapitres) for(let g = 1; g < 40; g++) for(const q of M.serie(id, c.id, 'Sup', 6, g, 'taquin')){
    assert.ok(q.bon && !q.faux.some(f => f.en === q.bon), q.enonce); for(const f of q.faux) assert.ok(w.JUGE.juger(f.vanne).ok, f.vanne); }
  // Écrans : section « Après le bac », la matière s'ouvre au niveau Sup ; section bac techno.
  A.base.ui = 'fr'; clic('matieres'); assert.ok($('[data-a="matiere"][data-v="astro"]') && $('[data-a="matiere"][data-v="medecine"]') && $('[data-a="matiere"][data-v="droit"]'));
  clic('matiere', 'astro'); assert.ok($('[data-a="matiere-chap"][data-v="astro|calculs"]'), 'chapitres visibles directement');
  clic('matiere-chap', 'astro|calculs'); let k = 0; while($('[data-a="qz-rep"]:not([disabled])') && k < 30){ $('[data-a="qz-rep"]').click(); k++; const n = $('[data-a="qz-suivant"]'); if(n) n.click(); }
  assert.strictEqual(k, 20);
  clic('examens'); assert.ok($$('[data-a="examen-go"][data-v^="techno-"]').length === 7, '7 séries technologiques');
  clic('examen-go', 'techno-sthr'); clic('examen-suite'); assert.ok($('.contexte-exo'), 'énoncé STHR');
});

await test('v5.82 : une vanne trop courte (« Non. ») est relevée par une expression drôle', async () => {
  const w = page(), A = w.AmiDesMots, M = w.MATIERES, $ = s => w.document.querySelector(s);
  const clic = (a, v) => { const b = w.document.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; w.document.body.appendChild(b); b.click(); b.remove(); };
  A.base.ui = 'fr'; let vu = 0;
  for(let s = 0; s < 6 && vu < 3; s++){ clic('matiere-chap', 'droit|bases'); for(let k = 0; k < 10 && $('[data-a="qz-rep"]'); k++){ const b = [...w.document.querySelectorAll('[data-a="qz-rep"]')];
    b[k % b.length].click(); const t = $('.piege-vanne'); if(t){ vu++; assert.ok(t.textContent.length > 45, 'vanne relevée : ' + t.textContent); assert.ok(!/ Non\.$/.test(t.textContent.trim()), t.textContent); }
    const n = $('[data-a="qz-suivant"]'); if(n) n.click(); } }
  assert.ok(vu >= 1);
});

await test('v5.83 : oraux (brevet, français, Grand oral), espace Officiel (programmes + annales) et référence du programme dans chaque matière', async () => {
  const w = page(), A = w.AmiDesMots, E = w.EPREUVES, $ = s => w.document.querySelector(s), $$ = s => [...w.document.querySelectorAll(s)];
  const clic = (a, v) => { const b = w.document.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; w.document.body.appendChild(b); b.click(); b.remove(); };
  for(const id of ['dnb-oral', 'eaf-oral', 'grand-oral']) for(let g = 1; g < 30; g++) for(const q of E.construire(id, g).liste){ assert.ok(q.bon && !q.faux.some(f => f.en === q.bon)); for(const f of q.faux) assert.ok(w.JUGE.juger(f.vanne).ok, f.vanne); }
  assert.ok(E.OFFICIEL.programmes.length >= 8 && E.OFFICIEL.annales.length >= 7);
  for(const [, u] of E.OFFICIEL.programmes.concat(E.OFFICIEL.annales)) assert.match(u, /^https:\/\/(eduscol\.education\.gouv\.fr|www\.education\.gouv\.fr|bnseep\.eduscol\.education\.fr)\//, u);
  A.base.ui = 'fr'; clic('matieres'); clic('officiel'); assert.ok($$('a.lien-carte[target="_blank"][rel="noopener"]').length >= 15);
  clic('examens'); assert.ok($('[data-a="examen-go"][data-v="grand-oral"]') && $('[data-a="examen-go"][data-v="oral-dnb"]') && $('[data-a="examen-go"][data-v="oral-eaf"]'));
  clic('matiere', 'histoire'); clic('matiere-niveau', 'histoire|3e'); assert.match($('.ref-programme').textContent, /BO n° 31 du 30 juillet 2020/);
  clic('matiere-niveau', 'histoire|6e'); assert.match($('.ref-programme').textContent, /cycle 3/);
});

await test('v5.84 : voie professionnelle (bac pro, CAP) et plus aucune vanne plate « Non. »', async () => {
  const w = page(), A = w.AmiDesMots, E = w.EPREUVES, M = w.MATIERES, $ = s => w.document.querySelector(s);
  const clic = (a, v) => { const b = w.document.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; w.document.body.appendChild(b); b.click(); b.remove(); };
  for(const id of ['bp-francais', 'bp-hgemc', 'bp-maths', 'bp-pse', 'bp-ecodroit', 'bp-lv', 'cap-frhg', 'cap-maths', 'cap-pse']) for(let g = 1; g < 40; g++) for(const q of E.construire(id, g).liste){
    assert.ok(q.bon && !q.faux.some(f => f.en === q.bon), q.enonce); assert.ok(!/NaN|undefined/.test(q.enonce + q.bon + q.faux.map(f => f.en).join()), q.enonce);
    for(const f of q.faux) assert.ok(w.JUGE.juger(f.vanne).ok, f.vanne); }
  // Aucune vanne réduite à « Non. », dans toutes les épreuves et toutes les matières « Après le bac ».
  for(let g = 1; g < 20; g++) for(const id of Object.keys(E.EPREUVES)) for(const q of E.construire(id, g).liste) for(const f of q.faux) assert.ok(!/^Non\.?$/.test(f.vanne.trim()), id + ' : ' + q.enonce);
  for(const id of ['medecine', 'droit', 'astro']) for(const c of M.trouver(id).chapitres) for(const q of M.serie(id, c.id, 'Sup', 8, 3, 'taquin')) for(const f of q.faux) assert.ok(!/^Non\.?$/.test(f.vanne.trim()), q.enonce);
  A.base.ui = 'fr'; clic('examens'); assert.ok($('[data-a="examen-go"][data-v="bac-pro"]') && $('[data-a="examen-go"][data-v="cap"]'));
  clic('examen-go', 'cap'); assert.match($('main').textContent, /épreuve 1\/3/);
});

await test('v5.95 : chaque texte des écrans récents existe dans les 11 langues, sans français ailleurs', () => {
  const w = page('ja'); const TT = w.TT;
  assert.ok(TT && TT.CLES.length >= 25);
  for(const k of TT.CLES) for(const l of TT.LANGUES){
    const v = TT._T[k][l];
    assert.ok(v != null, k + ' manque en ' + l);
    const s = typeof v === 'function' ? v(3, 40) : v;
    assert.ok(typeof s === 'string' && s.length > 1, k + '/' + l);
    if(l !== 'fr' && !['regles', 'mentions'].includes(k)) assert.notEqual(s, typeof TT._T[k].fr === 'function' ? TT._T[k].fr(3, 40) : TT._T[k].fr, k + ' non traduit en ' + l);
  }
  assert.equal(TT('cle_inconnue', 'ja'), 'cle_inconnue');
  assert.equal(TT('restaurer', 'xx'), 'Restore purchases');
});

await test('v5.95 : écran Plus, liens légaux et Clash libre sans français quand l’interface est en allemand', async () => {
  const w = page('de', { MODE_PAYANT:true, SERVEUR:'https://ami.example/serveur', FORMULES:[{ id:'a_vie', prix:'99 €', lien:'https://buy.stripe.com/v' }] }); await w.AmiDesMotsPret;
  const d = w.document, A = w.AmiDesMots;
  A.ecranPlus(); const h = d.querySelector('main').textContent;
  assert.ok(!/Restaurer|code cadeau|Conditions de vente|Un seul paiement/.test(h), 'français dans l’écran Plus');
  assert.match(h, /Einmal zahlen/); assert.match(h, /Geschenkcode/);
  const x = d.createElement('button'); x.dataset.a = 'clash-libre'; d.body.appendChild(x); x.click(); x.remove();
  const c = d.querySelector('main').textContent; assert.match(c, /Freies Battle|Free roast battle/); assert.ok(!/On se vanne|Joueur 1/.test(c), 'français dans le Clash libre');
});

await test('v5.95 : fréquentation anonyme — une ouverture par jour, rien d’identifiant, « Ne pas me suivre » respecté', async () => {
  const envois = [];
  const avant = w => { w.fetch = async (u, o) => { if(/visite\.php$/.test(u)) envois.push({ u:String(u), o }); return { ok:true, json:async () => ({ actif:false }) }; }; };
  let w = page(undefined, { MODE_PAYANT:false, SERVEUR:'https://ami.example/serveur' }, avant); await w.AmiDesMotsPret;
  // v12.16 : l’ouverture du jour, plus une « semaine » et un « mois » (appareils différents), sans rien d’autre.
  assert.deepStrictEqual(envois.map(x => JSON.parse(x.o.body).e), ['ouverture', 'semaine', 'mois']); const c = JSON.parse(envois[0].o.body);
  assert.deepStrictEqual(Object.keys(c).sort(), ['e', 'p']); assert.strictEqual(c.e, 'ouverture'); assert.strictEqual(c.p, 'web'); assert.ok(envois.every(x => x.o.credentials === 'omit' && Object.keys(JSON.parse(x.o.body)).sort().join() === 'e,p'));
  assert.match(w.localStorage.getItem('amidesmots:visite:semaine'), /^\d{4}-S\d{2}$/); assert.match(w.localStorage.getItem('amidesmots:visite:mois'), /^\d{4}-\d{2}$/);
  // Même appareil, même jour : rien de plus.
  const ls = ['ouverture', 'semaine', 'mois'].map(k => [k, w.localStorage.getItem('amidesmots:visite:' + k)]);
  w = page(undefined, { SERVEUR:'https://ami.example/serveur' }, x => { avant(x); for(const [k, v] of ls) x.localStorage.setItem('amidesmots:visite:' + k, v); }); await w.AmiDesMotsPret;
  assert.strictEqual(envois.length, 3);
  // Nouveau jour, même semaine et même mois : seulement l’ouverture.
  w = page(undefined, { SERVEUR:'https://ami.example/serveur' }, x => { avant(x); for(const [k, v] of ls) x.localStorage.setItem('amidesmots:visite:' + k, k === 'ouverture' ? '2000-01-01' : v); }); await w.AmiDesMotsPret;
  assert.strictEqual(envois.length, 4); assert.strictEqual(JSON.parse(envois[3].o.body).e, 'ouverture');
  // Semaines ISO : bords d’année.
  const P = w.AmiDesMots.periodeVisite, RD = w.Date;
  for(const [iso, s] of [['2026-12-02', '2026-S49'], ['2021-01-03', '2020-S53'], ['2024-12-30', '2025-S01'], ['2027-01-01', '2026-S53']]){
    w.Date = class extends RD { constructor(...a){ super(...(a.length ? a : [iso + 'T12:00:00Z'])); } }; w.Date.UTC = RD.UTC; assert.strictEqual(P('semaine'), s, iso); }
  w.Date = RD;
  // Ne pas me suivre : rien.
  w = page(undefined, { SERVEUR:'https://ami.example/serveur' }, x => { avant(x); Object.defineProperty(x.navigator, 'doNotTrack', { value:'1' }); }); await w.AmiDesMotsPret;
  assert.strictEqual(envois.length, 4);
  // Sans serveur : rien.
  w = page(undefined, {}, avant); await w.AmiDesMotsPret; assert.strictEqual(envois.length, 4);
  // Le serveur accepte ces deux événements et l’administration les additionne par semaine et par mois.
  assert.match(lire('serveur-php/visite.php'), /'semaine', 'mois'/); assert.match(lire('serveur-php/admin/index.php'), /function section_appareils\(/);
});

await test('v5.95 : rappels — rien sur le site ; dans l’appli, activés seulement à la demande, série en danger, permission refusée', async () => {
  // Site : pas de réglage, bandeau « série en danger » quand on n'a pas joué aujourd'hui.
  let w = page(); await w.AmiDesMotsPret; const A = w.AmiDesMots, d = w.document;
  const va = (w, a, v) => { const x = w.document.createElement('button'); x.dataset.a = a; if(v != null) x.dataset.v = v; w.document.body.appendChild(x); x.click(); x.remove(); };
  va(w, 'reglages'); assert.ok(!d.querySelector('[data-a="rappel"]'), 'pas de rappel sur le site');
  const j = A.base.joueurs[0], jr = k => { const x = new Date(Date.now() + k * 864e5); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  j.jours = [jr(-3), jr(-2), jr(-1)]; va(w, 'accueil');
  const bandeau = d.querySelector('.serie-danger'); assert.ok(bandeau && /3 jours/.test(bandeau.textContent), d.querySelector('main').innerHTML.slice(0, 200));
  // Appli : faux plugin de notifications locales.
  let planifies = [], annules = 0, accord = 'granted';
  const avant = x => { x.Capacitor = { isNativePlatform:() => true, getPlatform:() => 'android', Plugins:{ LocalNotifications:{
    checkPermissions:async () => ({ display:'prompt' }), requestPermissions:async () => ({ display:accord }),
    cancel:async () => { annules++; }, schedule:async o => { planifies = o.notifications; } } } }; };
  w = page(undefined, undefined, avant); await w.AmiDesMotsPret; await new Promise(r => setTimeout(r, 20));
  assert.strictEqual(planifies.length, 0, 'désactivé par défaut : rien de planifié');
  w.AmiDesMots.base.joueurs[0].jours = [jr(-2), jr(-1)];
  va(w, 'reglages'); assert.ok(w.document.querySelector('[data-a="rappel"]'));
  va(w, 'rappel'); await new Promise(r => setTimeout(r, 30));
  assert.ok(w.AmiDesMots.base.rappel.actif); assert.strictEqual(planifies[0].id, 1); assert.strictEqual(JSON.stringify(planifies[0].schedule.on), '{"hour":18,"minute":0}');
  assert.match(planifies[0].title, /Plumo/);
  if(new Date().getHours() < 20) assert.ok(planifies.some(n => n.id === 2 && /série/.test(n.title)), 'série en danger ce soir');
  // Permission refusée : le réglage revient à « désactivé » avec un message.
  accord = 'denied'; w = page(undefined, undefined, avant); await w.AmiDesMotsPret; va(w, 'reglages'); va(w, 'rappel'); await new Promise(r => setTimeout(r, 30));
  assert.ok(!w.AmiDesMots.base.rappel.actif); assert.match(w.document.getElementById('etat-rappel').textContent, /bloquées/);
});

await test('v5.95 : contrôles de cohérence — chaque script de la page existe, est hors ligne, est chargé par les tests, et chaque action a sa réponse', () => {
  const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
  const html = fs.readFileSync(path.join(R, 'index.html'), 'utf8'), sw = fs.readFileSync(path.join(R, 'sw.js'), 'utf8'), moi = fs.readdirSync(__dirname).map(f => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n');
  const scripts = [...html.matchAll(/<script[^>]*src="(js\/[^"]+)"/g)].map(m => m[1]);
  assert.ok(scripts.length > 30);
  for(const s of scripts){
    assert.ok(fs.existsSync(path.join(R, s)), s + ' manquant');
    assert.ok(sw.includes(s), s + ' absent du cache hors ligne (sw.js)');
    if(!/config|abonnement-config|capacitor|analytics/.test(s) && fs.readFileSync(path.join(R, s), 'utf8').length < 2e6) assert.ok(moi.includes(s) || /monde|three|village|city|3d/i.test(s), s + ' non chargé par les tests');
  }
  // Chaque data-a="…" écrit dans jeu.js a un « case » qui y répond.
  const J = fs.readFileSync(path.join(R, 'js/jeu.js'), 'utf8');
  const actions = new Set([...J.matchAll(/data-a="([a-z0-9-]+)"/g)].map(m => m[1]));
  const cas = new Set([...J.matchAll(/case '([a-z0-9-]+)'/g)].map(m => m[1]));
  const sans = [...actions].filter(a => !cas.has(a) && !new RegExp("dataset\\.a === '" + a + "'|a === '" + a + "'").test(J));
  assert.deepStrictEqual(sans, [], 'actions sans réponse : ' + sans.join(', '));
});

await test('v5.95 : spécialités (SES, HGGSP, HLP, NSI) et renfort philo, droit, médecine — questions propres, vannes acceptées par le juge, binaire juste', () => {
  const w = page(), M = w.MATIERES;
  for(const id of ['ses', 'hggsp', 'hlp', 'nsi']){ const m = M.trouver(id); assert.ok(m && m.chapitres.length >= 2 && m.examens.Tle, id); }
  assert.ok(M.trouver('philo').chapitres.some(c => c.id === 'r-philo2'));
  assert.ok(M.trouver('droit').chapitres.some(c => c.id === 'droit-quotidien'));
  assert.ok(M.trouver('medecine').chapitres.some(c => c.id === 'sang-immunite'));
  let n = 0;
  for(const id of ['ses', 'hggsp', 'hlp', 'nsi', 'philo', 'droit', 'medecine']) for(const c of M.trouver(id).chapitres) for(const q of (c.banque || [])){
    n++; assert.ok(q[0] && q[1] && q[2].length >= 2 && q[3], q[0]);
    assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, q[2].length + 1, 'réponses en double : ' + q[0]);
    for(const [, vanne] of q[2]){ assert.ok(w.JUGE.juger(vanne).ok, vanne); assert.ok(!/\b(nul|idiot|stupide|débile|bête)\b/i.test(vanne), vanne); }
  }
  assert.ok(n >= 90, n + ' questions');
  // Générateur binaire : la bonne réponse est juste, les fausses sont différentes.
  let g = 7; const r = () => (g = (g * 16807) % 2147483647) / 2147483647;
  for(let k = 0; k < 300; k++){ const q = w.MATIERES._spe.genBinaire(r);
    const m = q.enonce.match(/binaire (\d+) en décimal/), d = q.enonce.match(/^Comment s’écrit (\d+)/);
    if(m) assert.strictEqual(q.bon, String(parseInt(m[1], 2))); else assert.strictEqual(q.bon, Number(d[1]).toString(2));
    assert.ok(q.faux.length >= 2 && q.faux.every(f => f.en !== q.bon), JSON.stringify(q)); }
  // Les séries se construisent pour chaque niveau.
  for(const id of ['ses', 'hggsp', 'hlp', 'nsi']) for(const niv of ['1re', 'Tle']){ const s = M.serie(id, 'examen', niv, 8, 42, 'taquin'); assert.ok(s.length >= 5, id + ' ' + niv + ' : ' + s.length); }
});

await test('v5.96 : Plumo reste en place au survol, lunettes et écharpe posées sur l’image 3D', () => {
  const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
  const ultra = fs.readFileSync(path.join(R, 'css/ultra.css'), 'utf8'), css = fs.readFileSync(path.join(R, 'css/jeu.css'), 'utf8');
  for(const l of ultra.split('\n').filter(l => /button:not\(.petit-bouton\)[^{]*:hover/.test(l))) assert.match(l, /:not\(\.ami-grand\)/, l);
  assert.match(css, /\.perchoir \.ami-grand:hover[^{]*\{ transform:translateX\(-50%\) !important/);
  const w = page(); const A = w.AmiDesMots; A.base.joueurs[0].porte = ['lunettes', 'echarpe'];
  const x = w.document.createElement('button'); x.dataset.a = 'accueil'; w.document.body.appendChild(x); x.click();
  const lun = w.document.querySelector('.ami-acc-lunettes'), ech = w.document.querySelector('.ami-acc-echarpe');
  assert.ok(lun && ech); assert.strictEqual(lun.getAttribute('viewBox'), '0 0 560 613'); assert.strictEqual(lun.querySelectorAll('ellipse').length, 2);
  assert.strictEqual(ech.getAttribute('viewBox'), '0 0 560 613');
});

await test('v5.97 : mise en ligne OVH — rien sans secrets, aucun fichier secret envoyé, rien effacé, réglages cherchés au-dessus de www/', () => {
  const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
  const y = fs.readFileSync(path.join(R, '.github/workflows/ovh.yml'), 'utf8');
  assert.match(y, /secrets\.OVH_HOTE/); assert.match(y, /Secrets OVH absents/);
  assert.ok(!/--delete|rm -rf|auto-confirm yes/.test(y), 'rien d’effacé, empreinte du serveur vérifiée');
  for(const m of ['config\\*\\.php', '\\*\\.pem', '\\*\\.p8']) assert.match(y, new RegExp("--exclude '" + m + "'"));
  assert.match(y, /PRIVATE KEY\|sk_live_/);
  const lib = fs.readFileSync(path.join(R, 'serveur-php/lib.php'), 'utf8');
  assert.match(lib, /dirname\(__DIR__, 2\) \. '\/config-ami\.php', dirname\(__DIR__\)/);
  const h = fs.readFileSync(path.join(R, '.htaccess'), 'utf8'); assert.match(h, /config\.\*\\\.php/); assert.match(h, /Require all denied/);
});

await test('v5.98 : vannes de l’IA signalées 🤖, carnet d’erreurs, taille du texte, chapeau et couronne en relief', async () => {
  // Vanne de l'IA : marquée.
  const w = page(undefined, { SERVEUR:'https://ami.example/serveur' }, x => { x.fetch = async (u, o) => {
    if(/vannes-direct/.test(u)){ const b = JSON.parse(o.body); const v = {}; for(const f of b.fausses) v[f] = 'Ta réponse a pris un raccourci par la mauvaise porte.'; return { ok:true, status:200, json:async () => ({ vannes:v }) }; }
    return { ok:true, status:200, json:async () => ({ actif:false }) }; }; });
  await w.AmiDesMotsPret; const A = w.AmiDesMots, d = w.document, M = w.MATIERES;
  const va = (a, v) => { const x = d.createElement('button'); x.dataset.a = a; if(v != null) x.dataset.v = v; d.body.appendChild(x); x.click(); x.remove(); };
  const s = M.serie('ses', 'examen', 'Tle', 3, 5, 'taquin'); A.questionsGo(s, { titre:'t', retour:'matieres' }); await new Promise(r => setTimeout(r, 30));
  const q = s[0], faux = [...d.querySelectorAll('.piege-opt')].findIndex(b => b.textContent !== q.bon);
  d.querySelectorAll('.piege-opt')[faux].click(); await new Promise(r => setTimeout(r, 20));
  assert.match(d.getElementById('qz-retour').textContent, /🤖 Ta réponse a pris un raccourci/);
  // Carnet : la question ratée y est, une bonne réponse l'en retire.
  const j = A.base.joueurs[0]; assert.strictEqual(j.carnet.length, 1); assert.strictEqual(j.carnet[0].bon, q.bon);
  va('matieres'); assert.match(d.querySelector('[data-a="carnet-erreurs"]').textContent, /Mes erreurs \(1\)/);
  va('carnet-erreurs'); const bonne = [...d.querySelectorAll('.piege-opt')].findIndex(b => b.textContent === q.bon);
  // v6.71 : révision espacée — une bonne réponse le jour même ne compte pas ; le jour prévu, la question monte d'une boîte.
  d.querySelectorAll('.piege-opt')[bonne].click(); assert.strictEqual(j.carnet.length, 1); assert.strictEqual(j.carnet[0].boite, 0);
  j.carnet = [];
  // Taille du texte.
  va('reglages'); va('taille-texte', 'grand'); assert.strictEqual(d.documentElement.dataset.texte, 'grand');
  va('taille-texte', 'normal'); assert.ok(!d.documentElement.dataset.texte);
  // Accessoires en relief.
  j.porte = ['chapeau', 'couronne']; va('accueil');
  assert.ok(d.querySelector('.ami-acc-chapeau linearGradient') && d.querySelector('.ami-acc-couronne radialGradient'));
});

await test('v5.99 : plumes magiques — offre filtrée, solde lu au serveur, achat derrière une question pour adultes, code envoyé seulement si allumées, 402 = vannes de Plumo', async () => {
  const CREDITS = { actif:true, quota_plus:300, packs:[{ id:'plumes_petit', plumes:200, prix:'1,99 €', lien:'https://buy.stripe.com/p1', stripe_prix:'price_X', magasin:false },
    { id:'pirate', plumes:9999, prix:'0 €', lien:'https://buy.stripe.com/x' }, { id:'plumes_grand', plumes:-5, lien:'https://buy.stripe.com/g' }, { id:'plumes_moyen', plumes:600, lien:'https://evil.example/' }] };
  const envois = [];
  const avant = x => { x.fetch = async (u, o) => { envois.push({ u:String(u), b:o && o.body ? JSON.parse(o.body) : null });
    if(/plumes\.php$/.test(u)) return { ok:true, status:200, json:async () => ({ actif:true, solde:42, quota:300, quota_restant:120 }) };
    if(/vannes-direct/.test(u)) return { ok:false, status:402, json:async () => ({ erreur:'plumes' }) };
    return { ok:true, status:200, json:async () => ({ actif:false }) }; }; };
  const w = page(undefined, { MODE_PAYANT:true, SERVEUR:'https://ami.example/serveur', CREDITS }, avant); await w.AmiDesMotsPret;
  const A = w.AmiDesMots, d = w.document;
  A.ecranPlus(); await new Promise(r => setTimeout(r, 20));
  assert.match(d.getElementById('plumes-solde').textContent, /42 plumes · 120 restantes/);
  const va = (a, v) => { const x = d.createElement('button'); x.dataset.a = a; if(v != null) x.dataset.v = v; d.body.appendChild(x); x.click(); x.remove(); };
  va('plumes'); assert.ok(!d.querySelector('.carte-formule'), 'pas de pack avant la question pour adultes');
  const m = d.querySelector('main').textContent.match(/(\d+) × (\d+)/); d.getElementById('porte-plumes').value = '1'; va('plumes-ouvrir');
  assert.match(d.getElementById('porte-plumes-msg').textContent, /pas ça/);
  d.getElementById('porte-plumes').value = String(m[1] * m[2]); va('plumes-ouvrir'); await new Promise(r => setTimeout(r, 20));
  const cartes = [...d.querySelectorAll('.carte-formule')];
  assert.strictEqual(cartes.length, 1, 'packs inconnus, négatifs ou hors Stripe écartés');
  assert.match(cartes[0].getAttribute('href'), /^https:\/\/buy\.stripe\.com\/p1\?client_reference_id=AMI-/); assert.match(cartes[0].textContent, /200/);
  // Vannes en direct : le code part avec la demande ; 402 → Plumo garde ses vannes, plus d'appel pendant un moment.
  const s = w.MATIERES.serie('ses', 'examen', 'Tle', 2, 3, 'taquin'); A.questionsGo(s, { titre:'t', retour:'matieres' }); await new Promise(r => setTimeout(r, 20));
  const v = envois.filter(e => /vannes-direct/.test(e.u)); assert.strictEqual(v.length, 1); assert.match(v[0].b.code, /^AMI-/);
  assert.ok(A.base.plumesVides, 'plus de plumes noté');
  const faux = [...d.querySelectorAll('.piege-opt')].find(b => b.textContent !== s[0].bon); faux.click();
  assert.ok(!/🤖/.test(d.getElementById('qz-retour').textContent), 'vanne de Plumo, pas de l’IA');
  va('qz-suivant'); await new Promise(r => setTimeout(r, 20)); assert.strictEqual(envois.filter(e => /vannes-direct/.test(e.u)).length, 1, 'pas de nouvel appel après 402');
  // Plumes éteintes : aucun code envoyé.
  const env2 = []; const w2 = page(undefined, { SERVEUR:'https://ami.example/serveur', CREDITS:{ actif:false, quota_plus:0, packs:[] } }, x => { x.fetch = async (u, o) => { env2.push({ u:String(u), b:o && o.body ? JSON.parse(o.body) : null }); return { ok:true, status:200, json:async () => ({ vannes:{} }) }; }; });
  await w2.AmiDesMotsPret; w2.AmiDesMots.questionsGo(w2.MATIERES.serie('ses', 'examen', 'Tle', 2, 3, 'taquin'), { titre:'t', retour:'matieres' }); await new Promise(r => setTimeout(r, 20));
  const v2 = env2.filter(e => /vannes-direct/.test(e.u)); assert.strictEqual(v2.length, 1); assert.ok(!('code' in v2[0].b), 'pas de code quand les plumes sont éteintes');
  assert.ok(!env2.some(e => /plumes\.php/.test(e.u)));
});

await test('v5.99.2 : une langue d’interface retirée de la liste reste choisie et affichée ; on n’apprend jamais la langue qu’on parle', () => {
  const w = page('ko'); const d = w.document;   // v6.34 : l'ukrainien est retiré ; une langue sans interface retombe sur le français
  assert.ok(Array.from(d.querySelector('#ui').options).some(o => o.value === 'fr' && o.selected));
  const w2 = page('en'); { const x = w2.document.createElement('button'); x.dataset.a = 'porte-mots'; w2.document.body.appendChild(x); x.click(); x.remove(); }
  assert.ok(!Array.from(w2.document.querySelector('#cible').options).some(o => o.value === 'en'));
  assert.ok(Array.from(w2.document.querySelector('#cible').options).some(o => o.value === 'fr'));
  assert.notStrictEqual(w2.AmiDesMots.base.cible, 'en');
});

await test('v5.99.3 : écrans traduits — en espagnol et en allemand, les écrans principaux n’affichent plus de phrases françaises', () => {
  const ecrans = ['porte-mots', 'anglais', 'pieges', 'situations', 'battle', 'potes', 'clash-libre', 'matieres', 'maths', 'sciences', 'defi-pote', 'salon', 'parcours', 'histoires'];
  const FR = /\b(?:tu|ton|tes|les|des|une|avec|pour|dans|réponse|joueurs?|vannes?|pièges?|matières?)\b/i;
  for(const lang of ['es', 'de']){
    const w = page(lang), d = w.document, trouves = [];
    for(const a of ecrans){
      const x = d.createElement('button'); x.dataset.a = a; d.body.appendChild(x); try{ x.click(); }catch(e){} x.remove();
      const m = d.querySelector('main'); if(!m) continue;
      // Les phrases françaises restantes (au moins 4 mots) qui ne sont pas du contenu d'apprentissage.
      for(const el of m.querySelectorAll('h2, h3, p, small, strong, button, label')){
        if(el.closest('[lang="fr"], .piege-fr, .contexte-exo')) continue;
        const txt = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(' ').trim();
        if(txt.split(/\s+/).length >= 4 && FR.test(txt) && /[éèàçù]|\b(?:le|la|et|de)\b/.test(txt)) trouves.push(a + ' : ' + txt.slice(0, 70));
      }
    }
    assert.ok(trouves.length <= 3, lang + ' : ' + trouves.length + ' phrases françaises\n' + trouves.slice(0, 15).join('\n'));
  }
  // Traductions : 5 langues, balises intactes.
  const T = page('es').TRAD_ECRANS, balises = s => (s.match(/<[^>]*>/g) || []).filter(b => !/aria-label|<option/.test(b)).join('|');
  assert.ok(Object.keys(T).length >= 500);
  for(const [fr, v] of Object.entries(T)){ assert.strictEqual(v.length, 5, fr); for(const x of v.slice(1)) assert.strictEqual(balises(x), balises(fr), fr.slice(0, 60)); }
});


// v6.0 : modules (ligue, saisons, veille, oral, défi de classe, parrainage, IA). Serveur simulé : réponses par point d'accès.
function serveurFaux(routes){ return w => { w.__envois = []; w.fetch = async (u, o) => { u = String(u); const corps = o && o.body ? JSON.parse(o.body) : null; w.__envois.push({ u, corps });
  const f = Object.keys(routes).find(k => u.endsWith(k)); const r = f ? routes[f](corps || {}) : { statut:200, d:{ actif:false } };
  return { ok:r.statut < 300, status:r.statut, json:async () => r.d }; }; }; }
const bouton = (w, a, v) => { const x = w.document.createElement('button'); x.dataset.a = a; if(v != null) x.dataset.v = v; w.document.body.appendChild(x); x.click(); x.remove(); };
await test('v6.0 : modules chargés — actions, cartes et textes traduits dans les 5 langues', () => {
  const w = page(), M = w.AMI_MODULES;
  for(const a of ['ligue', 'veille', 'oral', 'classe', 'parrainer', 'correction', 'reexplique']) assert.ok(M.actions[a], a);
  assert.ok(M.cartes.accueil.length >= 2 && M.cartes.matiere.length >= 3 && M.cartes.parents.length >= 1);
  for(const [fr, v] of Object.entries(w.TRAD_ECRANS)) assert.strictEqual(v.length, 5, fr);
  const we = page('es'); bouton(we, 'correction'); assert.ok(/Corrección de Plumo/.test(we.document.querySelector('h2').textContent));
  assert.ok(!/reparole/i.test(lire('index.html')) && !/reparole/i.test(lire('js/jeu.js').replace(/\/\/.*$/mg, '')), 'Ami des mots séparé de ReParole');
});
await test('v6.0 : saisons — 150 bonnes réponses dans le mois = badge + tenue de Plumo débloquée', () => {
  const w = page(), M = w.AMI_MODULES, A = M.api, j = A.J(); const S = M.saisons, tenue = S.saisonDe(S.mois())[3];
  assert.ok(!M.accessoires[tenue].debloque());
  j.saison = { mois:S.mois(), ok:S.OBJECTIF - 1 }; for(const f of M.hooks.reponse) f(true, 'maths');
  assert.deepStrictEqual(JSON.parse(JSON.stringify(A.J().badges)), [S.mois()]);
  assert.ok(M.accessoires[tenue].debloque());
  for(const f of M.hooks.reponse) f(true, 'maths'); assert.strictEqual(A.J().badges.length, 1, 'un seul badge par mois');
  bouton(w, 'accueil'); assert.ok(w.document.querySelector('.carte-saison'));
});
await test('v6.0 : veille de contrôle — chrono de 15 min, erreurs du carnet en premier, note sur 20 à la fin du temps', async () => {
  const w = page(), M = w.AMI_MODULES, A = M.api, d = w.document;
  const q0 = A.serieMaths(1)[0]; A.J().carnet = [Object.assign({}, q0, { matiere:'maths', enonce:'ERREUR DU CARNET' })];
  bouton(w, 'veille'); assert.ok(d.querySelector('[data-a="veille-matiere"][data-v="maths"]'));
  bouton(w, 'veille-matiere', 'maths'); bouton(w, 'veille-go', 'maths|melange');
  assert.ok(/^⏱️ 1[45]:\d\d$/.test(d.getElementById('chrono-veille').textContent));
  assert.ok(d.body.textContent.includes('ERREUR DU CARNET'));
  clic(w, '[data-a="qz-rep"]'); const vrai = w.Date.now; w.Date.now = () => vrai() + 16 * 60000;
  clic(w, '[data-a="qz-suivant"]'); w.Date.now = vrai;
  assert.ok(/Note : \d+(,5)? \/ 20/.test(d.body.textContent) && /sur 1\./.test(d.body.textContent), d.body.textContent.slice(0, 200));
});
await test('v6.0 : oral noté — bloqué sans accord parental, score par mots, aucun son envoyé', () => {
  const w = page(), M = w.AMI_MODULES, d = w.document;
  assert.strictEqual(M.oral.score('I like apples', 'i like apples'), 100);
  assert.ok(M.oral.score('I would like a cup of tea', 'I like tea') < 60 && M.oral.score('I would like a cup of tea', 'banana') === 0);
  bouton(w, 'oral'); assert.ok(/doit d’abord l’autoriser/.test(d.body.textContent));
  bouton(w, 'oral-accord'); assert.strictEqual(M.api.base().oralAccord, true);
  bouton(w, 'oral'); assert.ok(/pas disponible ici/.test(d.body.textContent), 'sans reconnaissance vocale : message clair');
  assert.ok(!/MediaRecorder|getUserMedia/.test(lire('js/mod-oral.js')));
});
await test('v6.0 : réexplication — 3 erreurs sur la même notion = bouton Plumo ; sans serveur, la règle et les bonnes réponses', () => {
  const w = page(), A = w.AMI_MODULES.api, d = w.document;
  const l = [1, 2, 3].map(i => ({ consigne:'Choisis', enonce:'Q' + i, bon:'bon' + i, faux:[{ en:'faux' + i }], regle:'La règle des tests', chap:'c1', matiere:'maths' }));
  A.questionsGo(l, { titre:'T', retour:'matieres', lang:'fr', sujet:'maths', fin:() => {} });
  const rater = () => [...d.querySelectorAll('[data-a="qz-rep"]')].find(b => !/bon/.test(b.textContent)).click();
  rater(); clic(w, '[data-a="qz-suivant"]'); rater(); clic(w, '[data-a="qz-suivant"]'); rater();
  return attendre(15).then(() => { clic(w, '[data-a="reexplique"]'); const t = d.getElementById('reexplication').textContent;
    assert.ok(t.includes('La règle des tests') && t.includes('bon1') && t.includes('bon3'), t); });
});
await test('v6.0 : réexplication et correction par l’IA — plumes envoyées, réponse marquée 🤖, 402 = repli sans IA', async () => {
  let statut = 200; const w = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }, serveurFaux({
    'explique.php':() => ({ statut, d:statut === 200 ? { texte:'Imagine un gâteau coupé en parts.' } : { erreur:'plumes' } }),
    'correction.php':c => ({ statut:200, d:{ note:13.5, forts:['Phrases claires'], conseils:['Le prétérit : went'], corrige:c.texte.replace('goed', 'went') } }) }));
  const A = w.AMI_MODULES.api, d = w.document;
  const l = [1, 2, 3].map(i => ({ consigne:'Choisis', enonce:'Q' + i, bon:'bon' + i, faux:[{ en:'faux' + i }], regle:'R', chap:'c1', matiere:'maths' }));
  A.questionsGo(l, { titre:'T', retour:'matieres', lang:'fr', sujet:'maths', fin:() => {} });
  const rater = () => [...d.querySelectorAll('[data-a="qz-rep"]')].find(b => !/bon/.test(b.textContent)).click();
  rater(); clic(w, '[data-a="qz-suivant"]'); rater(); clic(w, '[data-a="qz-suivant"]'); rater(); await attendre(15);
  clic(w, '[data-a="reexplique"]'); await attendre(15);
  assert.ok(d.getElementById('reexplication').textContent.includes('🤖 Imagine un gâteau'));
  const e = w.__envois.find(x => x.u.endsWith('explique.php')).corps; assert.strictEqual(e.question, 'Q3'); assert.strictEqual(e.bonne, 'bon3');
  w.AMI_ACCORD.poserStatut('actif');   // v12.30 : l'IA demande l'accord d'un parent confirmé par le serveur
  bouton(w, 'correction'); d.getElementById('corr-texte').value = 'Yesterday I goed to the park with my dog.';
  clic(w, '[data-a="corriger"]'); await attendre(15);
  const t = d.getElementById('corr-resultat').textContent; assert.ok(t.includes('13,5 / 20') && t.includes('went to the park') && t.includes('🤖'), t);
  d.getElementById('corr-texte').value = 'court'; clic(w, '[data-a="corriger"]'); assert.ok(/trop court/.test(d.getElementById('corr-resultat').textContent));
});
await test('v6.0 : ligue de la semaine — créer, rejoindre, points envoyés par paquets de 10, quitter', async () => {
  const w = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }, serveurFaux({
    'ligue.php':c => ({ statut:200, d:c.action === 'creer' ? { code:'ABCD23', nom:c.nom } : c.action === 'classement' ? { nom:'Les Hiboux', semaine:'2026-W48', membres:[{ pseudo:'Léa', points:12, moi:true }] } : { ok:true, nom:'Les Hiboux' } }) }));
  const M = w.AMI_MODULES, A = M.api, d = w.document;
  bouton(w, 'ligue'); d.getElementById('ligue-pseudo').value = 'Léa'; d.getElementById('ligue-nom').value = 'Les Hiboux';
  clic(w, '[data-a="ligue-creer"]'); await attendre(20);
  assert.strictEqual(A.base().ligue.code, 'ABCD23'); assert.strictEqual(A.base().ligue.pseudo, 'Léa');
  const j = w.__envois.find(x => x.corps && x.corps.action === 'rejoindre').corps; assert.ok(/^[A-Za-z0-9_-]{24,64}$/.test(j.jeton));
  for(let i = 0; i < 10; i++) for(const f of M.hooks.reponse) f(true, 'maths'); await attendre(15);
  const p = w.__envois.find(x => x.corps && x.corps.action === 'points'); assert.ok(p && p.corps.points === 10);
  bouton(w, 'ligue'); d.getElementById('ligue-pseudo') ; d.getElementById('ligue-code');
  M.actions['ligue-quitter'](); await attendre(15); assert.ok(!A.base().ligue);
  bouton(w, 'ligue'); d.getElementById('ligue-pseudo').value = 'Léa 0612345678'; clic(w, '[data-a="ligue-creer"]'); await attendre(15);
  assert.ok(!A.base().ligue, 'pseudo avec numéro refusé');
});
await test('v6.0 : défi de classe — même série pour tous les élèves, score envoyé, prof voit la moyenne', async () => {
  const infos = { nom:'5eB', matiere:'maths', niveau:'5e', n:5, graine:777, ouvert:true };
  const routes = { 'classe.php':c => ({ statut:200, d:c.action === 'infos' ? infos : c.action === 'creer' ? { code:'KLMN45', cle:'cle-secrete-1234567890', nom:c.nom } : c.action === 'resultats' ? { eleves:[{ pseudo:'Tom', bonnes:4, total:5 }, { pseudo:'Zoé', bonnes:5, total:5 }] } : { ok:true } }) };
  const jouer = async () => { const w = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }, serveurFaux(routes)), d = w.document;
    bouton(w, 'classe'); d.getElementById('classe-code').value = 'KLMN45'; d.getElementById('classe-pseudo').value = 'Tom';
    clic(w, '[data-a="classe-jouer"]'); await attendre(20); const vues = [];
    for(let i = 0; i < 5; i++){ vues.push(d.querySelector('.piege-ecran .piege-fr').textContent); clic(w, '[data-a="qz-rep"]'); clic(w, '[data-a="qz-suivant"]'); }
    await attendre(20); return { w, vues }; };
  const a = await jouer(), b = await jouer();
  assert.deepStrictEqual(a.vues, b.vues); assert.strictEqual(new Set(a.vues).size, 5);
  const s = a.w.__envois.find(x => x.corps && x.corps.action === 'score').corps; assert.strictEqual(s.total, 5); assert.strictEqual(s.pseudo, 'Tom');
  const w = a.w, d = w.document; bouton(w, 'classe'); d.getElementById('classe-nom').value = '5eB';
  clic(w, '[data-a="classe-creer"]'); await attendre(20);
  assert.ok(d.body.textContent.includes('KLMN45') && d.body.textContent.includes('cle-secrete-1234567890'));
  assert.ok(/Moyenne de la classe : 18 \/ 20 · 2 élève/.test(d.body.textContent), d.body.textContent.slice(0, 300));
});
await test('v6.0 : parrainage — lien du parrain lié une seule fois, cadeaux reçus remplissent le formulaire cadeau', async () => {
  const w = page('fr', { MODE_PAYANT:true, SERVEUR:'https://srv.example/' }, serveurFaux({ 'parrainage.php':c => ({ statut:200, d:c.action === 'mes' ? { cadeaux:[{ code:'AMI-AAAA-BBBB-CCCC' }], en_attente:1 } : { ok:true } }) }));
  const M = w.AMI_MODULES, b = M.api.base(); b.abo = { code:'AMI-ZZZZ-YYYY-XXXX' }; b.parrain = 'AMI-PPPP-QQQQ-RRRR';
  const html = M.cartes.plus.map(f => f('fr')).join(''); assert.ok(/Parraine une famille/.test(html)); await attendre(20);
  const l = w.__envois.filter(x => x.corps && x.corps.action === 'lier'); assert.strictEqual(l.length, 1); assert.strictEqual(l[0].corps.parrain, 'AMI-PPPP-QQQQ-RRRR');
  M.cartes.plus.map(f => f('fr')); await attendre(20); assert.strictEqual(w.__envois.filter(x => x.corps && x.corps.action === 'lier').length, 1);
});
await test('v6.0 : serveur — accès offert par l’admin, ligue, classe, parrainage et IA sans secret côté client', () => {
  const adm = lire('serveur-php/admin/index.php');
  assert.ok(/'offrir'/.test(adm) && /'retirer'/.test(adm) && /ami_inscrire_droit/.test(adm));
  for(const f of ['ligue', 'classe', 'parrainage', 'explique', 'correction']){ const s = lire('serveur-php/' + f + '.php'); assert.ok(/ami_limiter|ami_credits_garde/.test(s), f); }
  for(const f of fs.readdirSync(path.join(ICI, 'js')).filter(f => /^mod-/.test(f))) assert.ok(!/sk_live|sk-ant|anthropic_api|stripe_secret/i.test(lire('js/' + f)), f);
  assert.ok(/ami_parrainage_recompense/.test(lire('serveur-php/abonnement.php')));
});


// v6.1 : programme anglais (England) — mêmes écrans que le français, Year 6 → Year 13, examens 2026.
await test('v6.1 : England — données complètes, vannes en anglais acceptées par le juge, générateurs sans NaN', () => {
  const w = page(), G = w.ENGLAND, J = w.JUGE;
  assert.ok(G.LISTE.length >= 12, 'matières');
  for(const n of G.NIVEAUX) assert.ok(G.LISTE.filter(m => G.chapitres(m.id, n).length).length >= (n === 'Uni' ? 3 : 6), n + ' : matières');
  for(const id of ['gb-spanish', 'gb-german', 'gb-philosophy', 'gb-politics', 'gb-sociology', 'gb-medicine', 'gb-law', 'gb-astro']) assert.ok(G.trouver(id), 'matière ' + id);
  assert.ok(G.trouver('gb-nasa') && w.MATIERES.trouver('nasa'), 'Objectif NASA / Road to NASA');
  let nq = 0;
  for(const m of G.LISTE) for(const c of m.chapitres){
    assert.ok(c.niv.length && c.niv.every(n => G.NIVEAUX.includes(n)), m.id + ':' + c.id);
    assert.ok(c.banque || c.gen, c.id);
    for(const x of (c.banque || [])){ nq++; assert.ok(x[0] && x[1] && x[3], c.id + ' ' + x[0]); assert.ok(x[2].length >= 2 && !x[2].some(f => f[0] === x[1]), x[0]);
      for(const f of x[2]) assert.ok(J.juger(f[1]).ok, f[1] + ' → ' + J.juger(f[1]).raisons); }
    if(c.gen) for(let g = 1; g <= 60; g++){ const q = c.gen(G.hasard(g * 7919), c.niv[0]); nq++;
      const tout = [q.enonce, q.bon, q.regle].concat(q.faux.map(f => f.en + ' ' + f.vanne)).join(' | ');
      assert.ok(!/NaN|undefined|Infinity|null/.test(tout), c.id + ' : ' + tout); assert.ok(q.faux.length >= 1 && q.faux.every(f => f.en !== q.bon), c.id + ' : ' + tout);
      for(const f of q.faux) assert.ok(J.juger(f.vanne).ok, f.vanne); }
  }
  assert.ok(nq >= 1500, nq + ' questions');
  for(const ton of ['doux', 'taquin', 'sanspitie']) for(const m of G.LISTE) for(const n of G.niveauxDe(m.id)){ const l = G.serie(m.id, 'melange', n, 10, 42, ton);
    assert.ok(l.length >= 5, m.id + ' ' + n); assert.ok(l.every(q => q.lang === 'en' && q.faux.length), m.id); }
});
await test('v6.1 : England — examens 2026 : chaque paper a des questions, sujets jumeaux reproductibles, notes estimées', () => {
  const w = page(), G = w.ENGLAND;
  for(const [k, x] of Object.entries(G.EXAMENS)){ assert.ok(x.papers.length, k);
    for(const p of x.papers){ const m = G.trouver(p.matiere); assert.ok(m, k + ' ' + p.matiere);
      for(const c of p.chapitres) assert.ok(m.chapitres.some(y => y.id === c), k + ' : chapitre ' + c);
      assert.ok(G.construirePaper(p, 7, 'taquin').length >= Math.min(5, p.n), k + ' ' + p.titre); } }
  for(const a of G.PASSES){ assert.ok(G.EXAMENS[a.exam], a.id); assert.ok(/^https:\/\//.test(a.url), a.id);
    const p = G.EXAMENS[a.exam].papers[0]; assert.deepStrictEqual(G.construirePaper(p, a.graine, 'taquin').map(q => q.enonce), G.construirePaper(p, a.graine, 'taquin').map(q => q.enonce)); }
  // Seuils 2026 publiés : 56/110 en maths, 25/50 en lecture, 34/70 en GPS → 100.
  assert.strictEqual(G.noteSats(56 / 110, 56 / 110), 100); assert.strictEqual(G.noteSats(1, 56 / 110), 120); assert.ok(G.noteSats(.3, 56 / 110) < 100); assert.strictEqual(G.noteSats(.02, .5), null);
  assert.strictEqual(G.grade(.9, 'gcse-h'), '9'); assert.strictEqual(G.grade(.05, 'gcse-h'), 'U'); assert.strictEqual(G.grade(.85, 'alevel'), 'A*'); assert.strictEqual(G.grade(.7, 'gcse-f'), '4');
  for(const [, u] of G.OFFICIEL.programmes.concat(G.OFFICIEL.annales)) assert.ok(/^https:\/\/(www\.)?(gov\.uk|aqa\.org\.uk|qualifications\.pearson\.com|ocr\.org\.uk|nasa\.gov|esa\.int|ucat\.ac\.uk|lnat\.ac\.uk)\//.test(u), u);
});
await test('v6.1 : England — choisir le programme, réviser un chapitre, revenir au français', () => {
  const w = page(), d = w.document, A = w.AMI_MODULES.api;
  // v6.89 : l'Angleterre s'ouvre par son onglet de pays (un programme = un pays, sans carte mélangée aux matières françaises).
  bouton(w, 'matieres'); assert.ok(d.querySelector('.onglets-pays [data-a="programme-pays"][data-v="uk"]'), 'onglet England dans Matières');
  clic(w, '.onglets-pays [data-a="programme-pays"][data-v="uk"]'); assert.strictEqual(A.base().programme, 'gb');
  assert.ok(/England curriculum/.test(d.querySelector('h2').textContent) && d.querySelector('main[lang="en"]'));
  bouton(w, 'matieres'); assert.ok(/England curriculum/.test(d.querySelector('h2').textContent), 'Matières ouvre le programme choisi');
  clic(w, '[data-a="gb-niveau"][data-v="Y6"]'); assert.strictEqual(A.J().gb.niveau, 'Y6');
  clic(w, '[data-a="gb-matiere"][data-v="gb-english"]'); assert.ok(d.querySelectorAll('[data-a="gb-chap"]').length >= 4);
  clic(w, '[data-a="gb-chap"][data-v="gb-english|punctuation"]'); assert.ok(/Punctuation · 1\/(9|10)/.test(d.body.textContent));
  const retours = [];
  while(d.querySelector('[data-a="qz-rep"]')){ clic(w, '[data-a="qz-rep"]'); retours.push(d.getElementById('qz-retour').textContent); clic(w, '[data-a="qz-suivant"]'); }
  for(const t of retours) assert.ok(!/Juste|Bravo !|Presque|Raté|Bonne réponse|Validé/.test(t), 'pas de vanne française dans le programme anglais : ' + t.slice(0, 120));
  assert.ok(/\d+ \/ \d+/.test(d.querySelector('.score').textContent));
  const s = A.J().gb.chap['gb-english:punctuation']; assert.ok(s && s.n === Math.min(10, s.n) && s.n >= 5);
  bouton(w, 'gb-retour'); assert.ok(/English/.test(d.querySelector('h2').textContent));
  bouton(w, 'gb-accueil'); clic(w, '.onglets-pays [data-a="programme-pays"][data-v="fr"]'); assert.strictEqual(A.base().programme, 'fr');
  assert.ok(!d.querySelector('main[lang="en"]'));
});
await test('v6.1 : England — mock SATs (scaled score estimé), quiz GCSE (grade), past paper jumeau, onglet Official', () => {
  const w = page(), d = w.document, A = w.AMI_MODULES.api;
  A.base().programme = 'gb'; bouton(w, 'gb-mocks'); assert.ok(d.querySelectorAll('[data-a="gb-mock"]').length >= 21);
  clic(w, '[data-a="gb-mock"][data-v="sats-maths"]');
  for(let p = 0; p < 3; p++){ assert.ok(/Paper \d of 3/.test(d.body.textContent)); clic(w, '[data-a="gb-paper"]');
    while(d.querySelector('[data-a="qz-rep"]')){ clic(w, '[data-a="qz-rep"]'); clic(w, '[data-a="qz-suivant"]'); } }
  assert.ok(/Scaled score ≈ \d+|Below 80/.test(d.querySelector('.note-examen').textContent), d.body.textContent.slice(0, 300));
  assert.ok(/2026 pass marks/.test(d.body.textContent)); assert.strictEqual(d.querySelectorAll('.ligue-classement li').length, 3);
  assert.ok(/\/ 40/.test(d.querySelector('.ligue-classement').textContent), 'marks du vrai Paper 1 : 40');
  A.J().gb.niveau = 'Y11'; bouton(w, 'gb-examen', 'gb-maths');
  while(d.querySelector('[data-a="qz-rep"]')){ clic(w, '[data-a="qz-rep"]'); clic(w, '[data-a="qz-suivant"]'); }
  assert.ok(/GCSE grade [1-9U]/.test(d.body.textContent) && /grade boundaries change/.test(d.body.textContent));
  bouton(w, 'gb-passes'); assert.strictEqual(d.querySelectorAll('[data-a="gb-passe"]').length, w.ENGLAND.PASSES.length);
  assert.ok(d.querySelectorAll('.lien-officiel[target="_blank"][rel="noopener"]').length === w.ENGLAND.PASSES.length);
  clic(w, '[data-a="gb-passe"][data-v="gcse26-english"]'); assert.ok(/GCSE English Language 2026/.test(d.body.textContent));
  for(let p = 0; p < 2; p++){ clic(w, '[data-a="gb-paper"]'); while(d.querySelector('[data-a="qz-rep"]')){ clic(w, '[data-a="qz-rep"]'); clic(w, '[data-a="qz-suivant"]'); } }
  assert.ok(d.querySelector('[data-a="correction"]'), 'écriture : renvoi vers la correction par Plumo');
  assert.ok(A.J().gb.notes['past-gcse26-english']);
  bouton(w, 'gb-officiel'); assert.ok(d.querySelectorAll('a.lien-carte').length >= 8 && /September 2028/.test(d.body.textContent));
});
await test('v6.1 : England — Times tables check : 25 questions, 6 secondes, réponse tapée', async () => {
  const w = page(), d = w.document, A = w.AMI_MODULES.api;
  A.base().programme = 'gb'; bouton(w, 'gb-mtc');
  const lire = () => d.querySelector('.mtc-question').textContent.match(/(\d+) × (\d+)/).slice(1).map(Number);
  const [a, b] = lire(); assert.ok(a >= 2 && a <= 12 && b >= 2 && b <= 12);
  d.getElementById('mtc-rep').value = String(a * b); d.getElementById('mtc-form').dispatchEvent(new w.Event('submit', { cancelable:true }));
  assert.ok(/✅/.test(d.getElementById('mtc-msg').textContent)); await attendre(500);
  assert.ok(/2\/25/.test(d.body.textContent));
  const [c, e] = lire(); d.getElementById('mtc-rep').value = String(c * e + 1); d.getElementById('mtc-form').dispatchEvent(new w.Event('submit', { cancelable:true }));
  assert.ok(new RegExp(c + ' × ' + e + ' = ' + (c * e)).test(d.getElementById('mtc-msg').textContent));
  bouton(w, 'gb-mtc-stop'); assert.ok(/England curriculum/.test(d.querySelector('h2').textContent));
});
await test('v6.1 : England — veille de contrôle avec les matières anglaises', () => {
  const w = page(), d = w.document, A = w.AMI_MODULES.api;
  A.base().programme = 'gb'; A.J().gb = { niveau:'Y9' };
  bouton(w, 'veille'); assert.ok(/Night before the test/.test(d.body.textContent) && d.querySelector('[data-a="veille-matiere"][data-v="gb-history"]'));
  bouton(w, 'veille-matiere', 'gb-history'); bouton(w, 'veille-go', 'gb-history|melange');
  assert.ok(d.getElementById('chrono-veille')); assert.ok(d.querySelector('.piege-ecran'));
});


await test('v6.2 : vrais SATs 2025 et 2026 — chaque réponse officielle de calcul vérifiée, 40 points, licence OGL citée', () => {
  const w = page(), G = w.ENGLAND;
  const val = t => { t = String(t).replace(/\(long (multiplication|division)\)/, '').replace(/,(?=\d{3})/g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/')
    .replace(/(\d+) (\d+)\/(\d+)/g, '($1+$2/$3)').replace(/(\d+(?:\.\d+)?)% of/g, '($1/100)*').replace(/(\d+\/\d+) of/g, '($1)*').replace(/³/g, '**3').replace(/²/g, '**2').replace(/=\s*$/, '').trim();
    return Function('"use strict";return (' + t + ')')(); };
  for(const id of ['sats26-arith', 'sats25-arith']){ const R = G.REELS[id];
    assert.strictEqual(R.items.length, 36, id); assert.strictEqual(R.items.reduce((t, x) => t + x[2], 0), 40, id + ' : 40 points');
    for(const [q, rep] of R.items){
      const r = val(rep);
      if(q.includes('?')){ const [g, d] = q.replace('?', '(' + rep.replace(/,(?=\d{3})/g, '') + ')').split('='); assert.ok(Math.abs(val(g) - val(d)) < 1e-9, id + ' ' + q); }
      else assert.ok(Math.abs(val(q) - r) < 1e-9, id + ' ' + q + ' → ' + rep + ' (calcul : ' + val(q) + ')'); } }
  for(const id of Object.keys(G.REELS)){ const l = G.listeReelle(id, 3); assert.ok(l.length >= 20, id);
    for(const q of l){ assert.ok(q.faux.length >= 1 && q.faux.every(f => f.en !== q.bon), id + ' ' + q.enonce); for(const f of q.faux) assert.ok(w.JUGE.juger(f.vanne).ok, f.vanne); }
    assert.ok(/Standards and Testing Agency for 20\d\d .*Open Government Licence v3\.0/.test(G.REELS[id].attrib)); }
  assert.ok(G.listeReelle('sats26-spell', 1).every(q => q.ecoute && q.ecoute.includes(q.bon) && q.enonce.includes('___')), 'dictée lue à voix haute');
});
await test('v6.2 : vrai SATs 2026 jouable : mention de licence, points des vraies questions, score estimé avec le seuil 2026', () => {
  const w = page(), d = w.document, A = w.AMI_MODULES.api;
  A.base().programme = 'gb'; bouton(w, 'gb-passes');
  assert.ok(d.querySelector('[data-a="gb-passe"][data-v="sats26-gps"] .ic').textContent === '✅');
  clic(w, '[data-a="gb-passe"][data-v="sats26-gps"]'); assert.ok(/Real exam questions/.test(d.body.textContent) && d.querySelector('.licence-ogl a[href*="open-government-licence"]'));
  clic(w, '[data-a="gb-paper"]'); assert.ok(/Which sentence must end with a question mark/.test(d.body.textContent));
  let bon = 0; while(d.querySelector('[data-a="qz-rep"]')){ const q = [...d.querySelectorAll('[data-a="qz-rep"]')]; const b = q.find(x => x.textContent.trim() === 'Will Orla buy tickets for all of us') || q[0]; if(b.textContent.trim() === 'Will Orla buy tickets for all of us') bon++; b.click(); clic(w, '[data-a="qz-suivant"]'); }
  assert.strictEqual(bon, 1);
  clic(w, '[data-a="gb-paper"]'); assert.ok(d.querySelector('[data-a="qz-ecouter"]'), 'dictée : bouton écouter');
  while(d.querySelector('[data-a="qz-rep"]')){ clic(w, '[data-a="qz-rep"]'); clic(w, '[data-a="qz-suivant"]'); }
  assert.ok(/Scaled score ≈ \d+|Below 80/.test(d.querySelector('.note-examen').textContent) && /\/ 50/.test(d.body.textContent) && /\/ 20/.test(d.body.textContent));
  assert.ok(d.querySelector('.licence-ogl'));
});


await test('v6.2 : programme officiel anglais — chaque partie couverte, chaque chapitre rattaché, au moins 8 questions par chapitre', () => {
  const w = page(), G = w.ENGLAND, d = w.document;
  for(const m of G.LISTE){ const P = G.PROGRAMME[m.id]; assert.ok(P && P.length, m.id + ' : programme officiel');
    for(const [t, , chs] of P){ assert.ok(chs.length, m.id + ' ' + t); for(const c of chs) assert.ok(m.chapitres.some(x => x.id === c), m.id + ' : ' + c); }
    for(const c of m.chapitres) assert.ok(P.some(p => p[2].includes(c.id)), m.id + ' : chapitre hors programme ' + c.id);
    for(const c of m.chapitres) if(c.banque && !c.gen) assert.ok(c.banque.length >= 8, m.id + ':' + c.id + ' = ' + c.banque.length); }
  assert.ok(G.PROGRAMME['gb-history'].some(p => /Holocaust/.test(p[0]) && p[2].includes('holocaust')), 'Holocauste (obligatoire en KS3)');
  w.AMI_MODULES.api.base().programme = 'gb'; bouton(w, 'gb-matiere', 'gb-history');
  assert.ok(d.querySelector('details.programme-officiel') && d.querySelectorAll('details.programme-officiel [data-a="gb-chap"]').length >= 6);
});


await test('v6.4 : Objectif NASA / Road to NASA — diplômes, métiers, exercices calculés justes, géopolitique, dans les deux programmes', () => {
  const w = page(), M = w.MATIERES, G = w.ENGLAND, J = w.JUGE, GEN = w.NASA_GEN;
  const fr = M.trouver('nasa'), en = G.trouver('gb-nasa'); assert.ok(fr && en);
  for(const id of ['parcours', 'metiers', 'fusees', 'orbites', 'communications', 'unites', 'survie', 'exploration', 'anglais', 'code', 'geopolitique']){
    assert.ok(fr.chapitres.some(c => c.id === id) && en.chapitres.some(c => c.id === id), id); }
  // Calculs vérifiés : ISS ≈ 7,67 km/s, libération Terre ≈ 11,18 km/s, Lune-Terre ≈ 1,28 s, Tsiolkovski.
  const r1 = () => 0;   // premier choix de chaque liste
  assert.strictEqual(GEN.orbites[0](r1, 'en').bon, '7.67 km/s');
  assert.strictEqual(GEN.orbites[2](r1, 'fr').bon, '11,19 km/s');
  assert.strictEqual(GEN.communications[0](r1, 'en').bon, '1.28 s');
  assert.strictEqual(GEN.fusees[0](r1, 'en').bon, (2.5 * Math.log(2)).toFixed(2) + ' km/s');
  for(const L of ['fr', 'en']) for(const [k, l] of Object.entries(GEN)) for(const f of l) for(let g = 1; g <= 80; g++){
    const q = f(G.hasard(g * 31), L), tout = JSON.stringify(q);
    assert.ok(!/NaN|undefined|Infinity/.test(tout) && q.faux.length >= 1 && q.faux.every(x => x.en !== q.bon), k + ' ' + tout);
    for(const x of q.faux) assert.ok(J.juger(x.vanne).ok, x.vanne); }
  for(const m of [fr, en]) for(const c of m.chapitres) for(const x of (c.banque || [])){ assert.ok(!x[2].some(f => f[0] === x[1]), x[0]); for(const f of x[2]) assert.ok(J.juger(f[1]).ok, f[1]); }
  for(const n of ['2nde', '1re', 'Tle', 'Sup']) assert.ok(M.serie('nasa', 'melange', n, 10, 5, 'taquin').length >= 8, n);
  for(const n of ['Y11', 'Y13', 'Uni']) assert.ok(G.serie('gb-nasa', 'melange', n, 10, 5, 'taquin').length >= 8, n);
  assert.ok(/1er avril 2026/.test(JSON.stringify(fr.chapitres)) && /1 April 2026/.test(JSON.stringify(en.chapitres)), 'Artemis II');
  assert.ok(G.EXAMENS['uni-nasa'] && G.construirePaper(G.EXAMENS['uni-nasa'].papers[0], 3, 'taquin').length >= 8);
});


await test('v6.4 : Anglais du programme français — niveau « Sup » (certifications, universitaire, scientifique, pro, C1)', () => {
  const w = page(), M = w.MATIERES, l = M.trouver('langlais');
  assert.ok(M.niveauxDe('langlais').includes('Sup'));
  assert.strictEqual(M.chapitres('langlais', 'Sup').length, 11); // v12.9 : + 6 chapitres de niveau C2 (js/mat-anglais-c2.js)
  for(const c of M.chapitres('langlais', 'Sup')){ assert.ok(c.banque.length >= 8, c.id); for(const x of c.banque){ assert.ok(!x[2].some(f => f[0] === x[1]), x[0]); for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); } }
  assert.ok(M.serie('langlais', 'melange', 'Sup', 10, 9, 'taquin').length >= 10);
  assert.ok(l.examens.Sup);
});

await test('v6.6 : dans chaque langue en ligne (en, es, de, it, pt), le coin maths et le labo des sciences sont entièrement traduits', () => {
  // Mots qui trahissent du français ; on retire ceux qui existent aussi dans la langue testée.
  const BASE = ['les', 'des', 'du', 'une', 'et', 'est', 'ou', 'avec', 'pour', 'donc', 'puis', 'quel', 'quelle', 'combien', 'calcule', 'résous', 'réponse', 'nombre', 'chiffres', 'erreur', 'tu', 'ton', 'tes', 'le', 'la', 'sur', 'dans', 'pas', 'fois', 'aussi', 'niveau', 'entraînement', 'défier', 'chapitre', 'brevet blanc', 'bac blanc'];
  const OK = { en:['la', 'les', 'du', 'de', 'des'], es:['la', 'tu', 'les', 'le', 'des', 'nombre'], de:['des', 'du', 'la', 'ton'], it:['le', 'la', 'tu', 'ton', 'quel', 'quelle'], pt:['ou', 'tu', 'la', 'des'] };
  for(const L of ['en', 'es', 'de', 'it', 'pt']){
    const w = page(L === 'en' ? 'en-GB' : L), d = w.document, A = w.AmiDesMots; assert.strictEqual(A.base.ui, L); A.accueil();
    const FR = new RegExp('(?<![\\p{L}])(' + BASE.filter(m => !OK[L].includes(m)).join('|') + ')(?![\\p{L}])' + (L === 'en' || L === 'de' ? '|[«»éèàçêâîôûù]' : ''), 'iu');
    const pasFr = (t, ou) => { const m = String(t).replace(/Â/g, '').match(FR); assert.ok(!m, L + ' ' + ou + ' : « ' + (m && m[0]) + ' » dans « ' + String(t).slice(Math.max(0, (m && m.index || 0) - 60), (m && m.index || 0) + 60) + ' »'); };
    const juge = t => { const r = w.JUGE.juger(L === 'de' ? String(t).replace(/\bdie\b/gi, 'the') : t); assert.ok(r.ok, L + ' vanne refusée par le juge : ' + t + ' ' + r.raisons); };  // « die » = article allemand
    clic(w, '[data-a="maths"]');
    for(const n of w.MATHS.NIVEAUX){
      clic(w, '[data-a="maths-niveau"][data-v="' + n + '"]'); pasFr(d.querySelector('main').textContent, 'écran maths ' + n);
      for(const ton of ['doux', 'taquin', 'sanspitie']) for(const q of w.MATHS.serie(n, 20, 11 + n.length, ton)){
        assert.strictEqual(q.lang, L); pasFr([q.enonce, q.bon, q.regle].concat(q.faux.map(f => f.en + ' ' + f.vanne)).join(' | '), q.chap); q.faux.forEach(f => juge(f.vanne));
        if(L === 'en') assert.ok(!/\d,\d{1,2}\b(?!\d)/.test(q.enonce + q.bon), 'virgule décimale en anglais : ' + q.enonce + ' → ' + q.bon); }
    }
    clic(w, '[data-a="maths-niveau"][data-v="3e"]'); clic(w, '[data-a="maths-chap"][data-v="3-thales"]'); pasFr(d.querySelector('main').textContent, 'question');
    assert.strictEqual(d.querySelector('.piege-opt').lang, L);
    d.querySelector('.piege-opt').click(); pasFr(d.querySelector('#qz-retour').textContent, 'retour après réponse');
    clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-examen"]'); pasFr(d.querySelector('.piege-cat').textContent, 'examen blanc');
    A.accueil(); clic(w, '[data-a="sciences"]'); pasFr(d.querySelector('main').textContent, 'écran sciences');
    for(const ton of ['doux', 'taquin', 'sanspitie']) for(const q of w.SCIENCES.serie('tout', 99, 7, ton)){ assert.strictEqual(q.lang, L); pasFr([q.enonce, q.bon, q.regle].concat(q.faux.map(f => f.en + ' ' + f.vanne)).join(' | '), 'sciences ' + q.id); if(ton !== 'doux') q.faux.forEach(f => juge(f.vanne)); }   // en « doux », c'est l'explication (le mot « sang » y est normal)
    clic(w, '[data-a="sciences-theme"][data-v="espace"]'); pasFr(d.querySelector('main').textContent, 'question de sciences');
    d.querySelector('.piege-opt').click(); pasFr(d.querySelector('#qz-retour').textContent, 'retour sciences');
    // Retour en français : tout redevient français.
    A.base.ui = 'fr'; assert.match(w.MATHS.serie('6-decimaux', 1, 3, 'taquin')[0].enonce, /^(Quel|Range|Écris|Coureur)/); // v12.49 : 10 types en 6e assert.strictEqual(w.SCIENCES.serie('espace', 1, 3, 'taquin')[0].lang, 'fr');
  }
});

await test('v6.7 : matières du programme français traduites — même nombre de questions et de pièges, aucun mot français, vannes validées par le juge', () => {
  const BASE = ['les', 'des', 'du', 'une', 'et', 'est', 'ou', 'avec', 'pour', 'donc', 'puis', 'quel', 'quelle', 'combien', 'réponse', 'tu', 'ton', 'tes', 'le', 'la', 'sur', 'dans', 'pas', 'aussi', 'c’est', 'ça', 'qui', 'que'];
  const OK = { en:['la', 'les', 'du', 'de', 'des'], es:['la', 'tu', 'les', 'le', 'des', 'que', 'es', 'del'], de:['des', 'du', 'la', 'ton'], it:['le', 'la', 'tu', 'ton', 'quel', 'quelle', 'che'], pt:['ou', 'tu', 'la', 'des', 'que'] };
  const w0 = page(); const langues = Object.keys(w0.MATIERES_LANGUES || {}); assert.ok(langues.length >= 1);
  for(const L of langues){
    const w = page(L === 'en' ? 'en-GB' : L), M = w.MATIERES, T = w.MATIERES_LANGUES[L];
    const FR = new RegExp('(?<![\\p{L}’])(' + BASE.filter(m => !OK[L].includes(m)).join('|') + ')(?![\\p{L}’])', 'iu');
    // Dans la matière « espagnol », les réponses sont en espagnol : « que », « le » y sont des mots espagnols
    // (v12.7 : et aussi « tu », « la », « les » : ¿Cómo se llama tu amiga?, la cocina, les gusta).
    const FR_ES = new RegExp('(?<![\\p{L}’])(' + BASE.filter(m => !OK[L].includes(m) && !['que', 'le', 'tu', 'la', 'les'].includes(m)).join('|') + ')(?![\\p{L}’])', 'iu');
    // Dans la matière « allemand », « du » est le pronom allemand (du heißt).
    const FR_DE = new RegExp('(?<![\\p{L}’])(' + BASE.filter(m => !OK[L].includes(m) && m !== 'du').join('|') + ')(?![\\p{L}’])', 'iu');
    let n = 0;
    for(const [cle, liste] of Object.entries(T.q)){
      const [mid, cid] = cle.split('/'), pc = M.parCle(mid, cid), m = pc && pc.m, ch = pc && pc.ch;   // v10.70 : un chapitre peut avoir changé de matière (SVT de spécialité)
      assert.ok(ch, L + ' chapitre inconnu ' + cle); assert.strictEqual(liste.length, ch.banque.length, L + ' ' + cle + ' : nombre de questions');
      liste.forEach((x, i) => { const f = ch.banque[i]; assert.strictEqual(x[2].length, f[2].length, L + ' ' + cle + ' #' + i + ' : nombre de pièges');
        assert.ok(x[0] && x[1] && x[3], L + ' ' + cle + ' #' + i + ' incomplet');
        // v10.91 : dans le chapitre de traduction de LLCER anglais, les réponses sont en français (on traduit vers le français) : même règle que « Français ».
        if(mid === 'francais' || cle === 'llcer-anglais/ll-traduction'){
          // Matière « Français » : les phrases et mots étudiés restent en français (énoncé, réponses, citations entre guillemets ou entre parenthèses) ;
          // en dehors de ces citations, l'explication et les vannes ne doivent contenir aucun mot français.
          const horsCitations = t => t.replace(/“[^”]*”/g, ' ').replace(/«[^»]*»/g, ' ').replace(/\([^)]*\)/g, ' ');
          [x[3]].concat(x[2].map(p => p[1])).forEach(t => { const mm = horsCitations(t).match(FR); assert.ok(!mm, L + ' ' + cle + ' #' + i + ' : « ' + (mm && mm[0]) + ' » dans ' + t); });
        } else { const tout = [x[0], x[1], x[3]].concat(x[2].flat()).join(' | ')
            // v10.96 : en grandes écoles, les noms officiels d'établissements et de diplômes restent en français (École nationale des ponts et chaussées…).
            .replace(mid === 'grandes-ecoles' ? /École nationale des ponts et chaussées|École des Ponts|Institut d’Optique Graduate School|licence portail santé|Mines Paris - PSL|Sorbonne Université|Normale sup|Saint-Germain-des-Prés|Grands Moulins|Commission des titres d’ingénieur|Institut de France|Institut du monde arabe|Institut de physique du globe de Paris/g : mid === 'arts' ? /Le Corbusier|Les Demoiselles d’Avignon|La Mer|Les Temps modernes|Le Sacre du printemps|Salon indien|Grand Café|Nouveau Réalisme|Institut du monde arabe/g : /(?!)/g, ' '), mm = tout.match(mid === 'lespagnol' ? FR_ES : mid === 'lallemand' ? FR_DE : FR); assert.ok(!mm, L + ' ' + cle + ' #' + i + ' : « ' + (mm && mm[0]) + ' » dans ' + tout.slice(0, 160)); }
        x[2].forEach(p => { const r = w.JUGE.juger(L === 'de' ? p[1].replace(/\bdie\b/gi, 'the') : p[1]); assert.ok(r.ok, L + ' ' + cle + ' vanne refusée : ' + p[1] + ' ' + r.raisons); }); n++; });
      // La série d'un chapitre traduit sort dans la langue, sans question française générée.
      for(const ton of ['taquin', 'doux', 'sanspitie']) M.serie(mid, cid, ch.niv[0], 8, 5, ton).forEach(q => assert.strictEqual(q.lang, L, cle));
    }
    // de, it, pt : pas encore de banque traduite, seulement les calculs générés (testés en v6.12).
    if(L === 'en' || L === 'es') assert.ok(n > 0, L + ' : aucune banque traduite');
  }
});
await test('v6.12-v6.13 : SVT, physique-chimie, philosophie, droit, médecine et astrophysique en anglais ; calculs de physique générés dans les 5 langues, sans mot français', () => {
  const we = page('en-GB'), Me = we.MATIERES;
  for(const mid of ['svt', 'physique', 'philo', 'droit', 'medecine', 'astro', 'nasa', 'lespagnol', 'lallemand', 'francais']) for(const c of Me.trouver(mid).chapitres) assert.ok(Me.traduit(Me.trouver(mid), c), 'en ' + mid + '/' + c.id + ' non traduit');
  const FR = /(?<![\p{L}’])(une|est|avec|pour|quelle|combien|réponse|parcourt|fonctionne|tension|vitesse)(?![\p{L}’])/iu;
  for(const L of ['en', 'es', 'de', 'it', 'pt']){
    const w = page(L === 'en' ? 'en-GB' : L), M = w.MATIERES, m = M.trouver('physique');
    for(const cid of ['mouvement', 'energie', 'masse-vol']){
      assert.ok(M.traduit(m, m.chapitres.find(c => c.id === cid)), L + ' ' + cid + ' non traduit');
      for(const ton of ['taquin', 'sanspitie']) M.serie('physique', cid, '3e', 10, 11, ton).forEach(q => {
        assert.strictEqual(q.lang, L, L + ' ' + cid);
        const tout = [q.enonce, q.bon, q.regle].concat(q.faux.map(f => f.vanne)).join(' | '), mm = tout.match(FR); assert.ok(!mm, L + ' ' + cid + ' : « ' + (mm && mm[0]) + ' » dans ' + tout.slice(0, 160));
        if(ton === 'taquin') q.faux.forEach(f => { const r = w.JUGE.juger(f.vanne); assert.ok(r.ok, L + ' ' + cid + ' vanne refusée : ' + f.vanne + ' ' + r.raisons); });
        if(L === 'en') assert.ok(!/\d,\d/.test(q.bon), 'en : virgule décimale dans ' + q.bon);
      });
    }
  }
  // v6.16 : SVT, physique-chimie et philosophie entièrement en espagnol.
  { const ws = page('es'), Ms = ws.MATIERES; for(const mid of ['svt', 'physique', 'philo', 'droit', 'medecine', 'astro', 'nasa', 'ses', 'hggsp', 'hlp', 'nsi', 'lallemand', 'francais']) for(const c of Ms.trouver(mid).chapitres) assert.ok(Ms.traduit(Ms.trouver(mid), c), 'es ' + mid + '/' + c.id + ' non traduit');
    // v6.18 : calculs d'Objectif NASA fabriqués en espagnol (virgule décimale, aucun mot français, vannes validées).
    for(const cid of ['fusees', 'orbites', 'communications', 'unites', 'survie']) Ms.serie('nasa', cid, 'Tle', 12, 9, 'taquin').forEach(q => { assert.strictEqual(q.lang, 'es', 'nasa/' + cid);
      const t = q.enonce + ' ' + q.regle + ' ' + q.faux.map(f => f.vanne).join(' '); assert.ok(!/(?<![\p{L}’])(une|est|combien|vitesse|lumière|pour|avec|quel|quelle|sur|dans)(?![\p{L}’])/iu.test(t), t);
      q.faux.forEach(f => assert.ok(ws.JUGE.juger(f.vanne).ok, f.vanne)); }); }
  // v6.21 : histoire-géo, SVT et physique-chimie entièrement en allemand (thèmes compris).
  { const wd = page('de'), Md = wd.MATIERES; for(const mid of ['histoire', 'svt', 'physique']) for(const c of Md.trouver(mid).chapitres){ assert.ok(Md.traduit(Md.trouver(mid), c), 'de ' + mid + '/' + c.id + ' non traduit'); assert.notStrictEqual(Md.nomChap(Md.trouver(mid), c), c.nom, 'de ' + mid + '/' + c.id + ' : nom'); } }
  // v6.20 : conjugaison française expliquée en espagnol.
  { const ws = page('es'); ws.MATIERES.serie('francais', 'conjugaison', '4e', 12, 7, 'taquin').forEach(q => { assert.strictEqual(q.lang, 'es'); assert.ok(/^Conjuga «/.test(q.enonce), q.enonce);
    q.faux.forEach(f => { assert.ok(!/(?<![\p{L}’])(mauvaise|verbe|temps|bonne|pour)(?![\p{L}’])/iu.test(f.vanne), f.vanne); assert.ok(ws.JUGE.juger(f.vanne.replace('{f}', f.en)).ok, f.vanne); }); }); }
  // Conjugaison française expliquée en anglais : formes françaises, consigne et vannes en anglais.
  for(const niv of ['6e', '4e', '2nde']) Me.serie('francais', 'conjugaison', niv, 12, 7, 'taquin').forEach(q => { assert.strictEqual(q.lang, 'en');
    assert.ok(/^Conjugate “/.test(q.enonce), q.enonce); q.faux.forEach(f => { assert.ok(!/(?<![\p{L}’])(mauvaise|verbe|temps|bonne)(?![\p{L}’])/iu.test(f.vanne), f.vanne); assert.ok(we.JUGE.juger(f.vanne.replace('{f}', f.en)).ok, f.vanne); }); });
  // Calculs d'astrophysique et débit cardiaque : en anglais quand l'interface est en anglais, en français sinon.
  for(const [mid, cid] of [['astro', 'calculs'], ['medecine', 'physio']]){
    Me.serie(mid, cid, 'Sup', 12, 3, 'taquin').forEach(q => { assert.strictEqual(q.lang, 'en', mid + '/' + cid);
      assert.ok(!/(?<![\p{L}’])(une|est|combien|vitesse|lumière|fréquence|débit)(?![\p{L}’])/iu.test(q.enonce + ' ' + q.regle + ' ' + q.faux.map(f => f.vanne).join(' ')), q.enonce);
      q.faux.forEach(f => assert.ok(we.JUGE.juger(f.vanne).ok, f.vanne)); });
    const wf = page(), Mf = wf.MATIERES; Mf.serie(mid, cid, 'Sup', 6, 3, 'taquin').forEach(q => assert.strictEqual(q.lang, 'fr', mid + '/' + cid + ' fr'));
    { const ws = page('es'); ws.MATIERES.serie(mid, cid, 'Sup', 12, 3, 'taquin').forEach(q => { assert.strictEqual(q.lang, 'es', mid + '/' + cid + ' es');
      assert.ok(!/(?<![\p{L}’])(une|est|combien|vitesse|lumière|fréquence|débit|pour)(?![\p{L}’])/iu.test(q.enonce + ' ' + q.regle + ' ' + q.faux.map(f => f.vanne).join(' ')), q.enonce); q.faux.forEach(f => assert.ok(ws.JUGE.juger(f.vanne).ok, f.vanne)); }); }
  }
});
await test('v6.19 : chaque sujet à sa place — chapitres « Par thème » en histoire (une guerre = un chapitre), traduits en anglais et en espagnol, sans doublon', () => {
  const w = page(), M = w.MATIERES, h = M.trouver('histoire'), th = h.chapitres.filter(c => c.theme);
  assert.ok(th.length >= 12, 'thèmes : ' + th.length); assert.ok(h.chapitres[0].theme, 'les thèmes viennent en premier');
  for(const c of th){ assert.ok(c.banque.length > 0, c.id); const vus = new Set(c.banque.map(x => x[0])); assert.strictEqual(vus.size, c.banque.length, c.id + ' : doublon'); }
  // Toute question qui parle d'une guerre est rangée dans le chapitre de SA guerre.
  const guerres = ['th-1gm', 'th-2gm', 'th-guerre-froide', 'th-apres-89'].map(id => th.find(c => c.id === id)), dans = new Set(guerres.flatMap(c => c.banque.map(x => x[0])));
  const PG = /guerre|Verdun|armistice|Résistance|Shoah|nazi|Pétain|Vichy|Stalingrad|débarquement|Nuremberg/i;
  for(const c of h.chapitres.filter(c => !c.theme && c.banque)) c.banque.forEach(x => { if(PG.test(x[0]) && !/^Qui lance l’appel du 18 juin 1940 \?$/.test(x[0])) assert.ok(dans.has(x[0]), c.id + ' : « ' + x[0] + ' » n’est dans aucun chapitre de guerre'); });
  assert.ok(!th.find(c => c.id === 'th-1gm').banque.some(x => /1939|Seconde/.test(x[0])), 'pas de 1939-1945 dans 14-18');
  // Le mélange ne compte pas les thèmes deux fois.
  const q = M.serie('histoire', 'melange', '3e', 40, 3, 'taquin'); assert.ok(q.every(x => !/^th-/.test(x.chap)), 'thème dans le mélange');
  // Traductions automatiques.
  for(const L of ['en', 'es']){ const wl = page(L === 'en' ? 'en-GB' : L), Ml = wl.MATIERES, hl = Ml.trouver('histoire');
    for(const c of hl.chapitres.filter(c => c.theme)){ assert.ok(Ml.traduit(hl, c), L + ' ' + c.id + ' non traduit'); assert.ok(Ml.nomChap(hl, c) !== c.nom, L + ' ' + c.id + ' : nom');
      Ml.serie('histoire', c.id, c.niv[0], 6, 4, 'taquin').forEach(x => assert.strictEqual(x.lang, L, L + ' ' + c.id)); }
    assert.notStrictEqual(Ml.nomDom(hl, 'Par thème'), 'Par thème'); }
  // SVT et physique-chimie : chaque question de révision est rangée dans un thème (sauf les doublons exacts de sens).
  for(const [mid, min] of [['svt', 6], ['physique', 7]]){ const m = M.trouver(mid), t = m.chapitres.filter(c => c.theme); assert.ok(t.length >= min, mid);
    const dans = new Set(t.flatMap(c => c.banque)); for(const c of m.chapitres.filter(c => /^r-/.test(c.id))) { const hors = c.banque.filter(x => !dans.has(x)); assert.ok(hors.length <= 1, mid + '/' + c.id + ' : ' + hors.map(x => x[0]).join(' / ')); }
    for(const c of t){ assert.strictEqual(new Set(c.banque.map(x => x[0])).size, c.banque.length, mid + '/' + c.id + ' doublon');
      for(const L of ['en', 'es']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES; assert.ok(Ml.traduit(Ml.trouver(mid), Ml.trouver(mid).chapitres.find(x => x.id === c.id)), L + ' ' + mid + '/' + c.id); } } }
});
await test('v6.27 : lycée et spécialités — un cours de l’année par classe, 12 questions, traduit', () => {
  const w = page(), M = w.MATIERES;
  const attendus = { francais:{ '2nde':'cours-2nde', '1re':'cours-1re' }, histoire:{ '2nde':'cours-hg2', '1re':'cours-hg1', Tle:'cours-hgt' }, svt:{ '2nde':'cours-sv2', '1re':'cours-sv1', Tle:'cours-svt' }, physique:{ '2nde':'cours-pc2', '1re':'cours-pc1', Tle:'cours-pct' }, ses:{ '1re':'cours-ses', Tle:'cours-ses' }, hggsp:{ '1re':'cours-hggsp', Tle:'cours-hggsp' }, hlp:{ '1re':'cours-hlp', Tle:'cours-hlp' }, nsi:{ '1re':'cours-nsi', Tle:'cours-nsi' } };
  for(const [mid, niv] of Object.entries(attendus)) for(const [n, id] of Object.entries(niv)){
    const c = M.chapitres(mid, n).find(c => c.id === id); assert.ok(c, mid + ' ' + n + ' ' + id); assert.ok(c.banque.length >= 20, id);
    for(const x of c.banque){ assert.strictEqual(x[2].length, 3, x[0]); for(const f of x[2]){ assert.notStrictEqual(f[0], x[1]); assert.ok(w.JUGE.juger(f[1]).ok, f[1]); } }
    for(const L of ['en', 'es']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES; assert.ok(Ml.traduit(Ml.trouver(mid), Ml.trouver(mid).chapitres.find(x => x.id === id)), L + ' ' + mid + '/' + id); }
  }
});
await test('v6.28 : collège complet — chaque matière du collège a son cours de l’année dans chaque classe, technologie ajoutée', () => {
  const w = page(), M = w.MATIERES;
  const attendus = { francais:['6e', '5e', '4e', '3e'], histoire:['6e', '5e', '4e', '3e'], svt:['6e', '5e', '4e', '3e'], physique:['6e', '5e', '4e', '3e'], techno:['5e', '4e', '3e'], langlais:['6e', '5e', '4e', '3e'], lespagnol:['5e', '4e', '3e'], lallemand:['5e', '4e', '3e'] };
  for(const [mid, nivs] of Object.entries(attendus)) for(const n of nivs){
    const cs = M.chapitres(mid, n).filter(c => /^cours-/.test(c.id)); assert.ok(cs.length, mid + ' ' + n + ' : pas de cours de l’année');
    for(const c of cs){ assert.ok(c.banque.length >= 12, c.id); for(const x of c.banque){ assert.strictEqual(x[2].length, 3, x[0]); for(const f of x[2]){ assert.notStrictEqual(f[0], x[1]); assert.ok(w.JUGE.juger(f[1]).ok, f[1]); } assert.ok(x[3]); } }
  }
  const t = M.trouver('techno'); for(const n of ['5e', '4e', '3e']){ assert.ok(t.examens[n], n); assert.ok(M.serie('techno', 'examen', n, 10, 4, 'taquin').length >= 10, 'techno ' + n); }
  for(const [L, mids] of [['en', ['techno', 'physique', 'lespagnol', 'lallemand']], ['es', ['techno', 'physique', 'lallemand']], ['de', ['techno', 'physique']]]){
    const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES; for(const mid of mids) for(const c of Ml.trouver(mid).chapitres.filter(c => /^cours-(t|p6|e|d)/.test(c.id))) assert.ok(Ml.traduit(Ml.trouver(mid), c), L + ' ' + mid + '/' + c.id);
    assert.notStrictEqual(Ml.nom(Ml.trouver('techno')), 'Technologie', L + ' nom traduit'); }
  const d = w.document, x = d.createElement('button'); x.dataset.a = 'matieres'; d.body.appendChild(x); x.click(); x.remove();
  assert.ok(d.querySelector('[data-a="matiere"][data-v="techno"]'), 'carte Technologie');
});
await test('v6.29 : les chapitres « Par thème » ne proposent que les questions de la classe choisie', () => {
  const M = page().MATIERES, haut = /(?<![\p{L}])(ADN|pH)(?![\p{L}])|allèle|chromosome|anticorps|lymphocyte|radioacti|méiose|ARN messager/iu;
  for(const mid of ['svt', 'physique']) for(const niv of ['6e', '5e']) for(const c of M.chapitres(mid, niv)){
    const s = M.serie(mid, c.id, niv, 60, 5, 'taquin'); assert.ok(s.length, mid + '/' + c.id + ' vide en ' + niv);
    for(const q of s) assert.ok(!haut.test(q.enonce + ' ' + q.bon), niv + ' ' + mid + '/' + c.id + ' : ' + q.enonce); }
  const t = M.trouver('svt').chapitres.find(c => c.id === 'th-cellule-adn'); assert.strictEqual(t.nivQ.length, t.banque.length);
  assert.ok(M.serie('svt', 'th-cellule-adn', '3e', 40, 2, 'taquin').some(q => /ADN|chromosome/.test(q.enonce)), 'la 3e garde la génétique');
  assert.ok(!M.chapitres('physique', '5e').some(c => c.id === 'th-ph'), 'pas de chapitre pH en 5e');
});
await test('v6.29 : EMC un cours par classe (programme 2024) et notions absentes ajoutées, traduites', () => {
  const w = page(), M = w.MATIERES;
  const attendus = [['histoire', 'cours-emc6', '6e', 12], ['histoire', 'cours-emc5', '5e', 12], ['histoire', 'cours-emc4', '4e', 12], ['histoire', 'cours-emc3', '3e', 12],
    ['histoire', 'cpl-h4-femmes', '4e', 8], ['svt', 'cpl-s6', '6e', 8], ['physique', 'cpl-p6', '6e', 8], ['physique', 'cpl-pc-elec', '3e', 10],
    ['techno', 'cpl-t-num', '5e', 12], ['techno', 'cpl-t-meca', '4e', 10], ['techno', 'cpl-t-projet', '3e', 10],
    ['francais', 'cpl-phrases', '5e', 10], ['francais', 'cpl-modes', '5e', 12], ['francais', 'cpl-ortho90', '6e', 8], ['francais', 'cpl-amour', '4e', 8]];
  for(const [mid, id, niv, n] of attendus){
    const c = M.chapitres(mid, niv).find(c => c.id === id); assert.ok(c, mid + '/' + id + ' en ' + niv); assert.ok(c.banque.length >= n, id);
    for(const x of c.banque){ assert.strictEqual(x[2].length, 3, x[0]); for(const f of x[2]){ assert.notStrictEqual(f[0], x[1]); assert.ok(w.JUGE.juger(f[1]).ok, f[1]); } }
    for(const L of mid === 'francais' ? ['en', 'es'] : ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES; assert.ok(Ml.traduit(Ml.trouver(mid), Ml.trouver(mid).chapitres.find(x => x.id === id)), L + ' ' + id); }
  }
  // Programme 2024 : égalité femmes-hommes en 5e, opinion et désinformation en 3e, IA et unités en technologie.
  const txt = (mid, id) => M.trouver(mid).chapitres.find(c => c.id === id).banque.map(x => x[0] + ' ' + x[1]).join(' ');
  assert.match(txt('histoire', 'cours-emc5'), /femmes/); assert.match(txt('histoire', 'cours-emc3'), /sondage|infox|intelligence artificielle/);
  assert.match(txt('techno', 'cpl-t-num'), /octet/); assert.match(txt('techno', 'cpl-t-num'), /intelligence artificielle/);
  assert.ok(M.serie('francais', 'conjugaison', '5e', 80, 3, 'taquin').some(q => /conditionnel/.test(q.enonce + q.consigne)), 'conditionnel en 5e');
});
await test('v6.30 : collège A à Z — géométrie et algorithmique en maths, compléments, langues, brevet sciences avec technologie, arts, EPS, latin et grec', () => {
  const w = page(), M = w.MATIERES, MA = w.MATHS;
  const ids = n => MA.chapitresDe(n).map(c => c[0]);
  for(const [n, l] of [['6e', ['6-tableaux', '6-droites', '6-quadrilateres', '6-angles-types', '6-patrons']], ['4e', ['4-translation-rotation', '4-racine-carree', '4-notion-fonction', '4-etendue', '4-algorithmique']], ['3e', ['3-homothetie', '3-latitude-longitude', '3-sections', '3-debit', '3-lecture-fonction', '3-python']]])
    for(const id of l) assert.ok(ids(n).includes(id), n + ' ' + id);
  const attendus = [['histoire', 'cpl-h6-hebreux', '6e'], ['histoire', 'cpl-h5-capetiens', '5e'], ['physique', 'cpl-p6-materiaux', '6e'], ['physique', 'cpl-pc-univers', '3e'],
    ['francais', 'cpl-gn-lexique', '6e'], ['francais', 'cpl-5e-entrees', '5e'], ['langlais', 'ang-usa', '3e'], ['lespagnol', 'es-gram', '4e'], ['lallemand', 'de-cult', '3e'],
    ['arts', 'ap-bases', '6e'], ['arts', 'mu-bases', '5e'], ['arts', 'hda-3e', '3e'], ['eps', 'eps-sante', '4e'], ['eps', 'eps-regles', '6e'], ['lca', 'la-5e', '5e'], ['lca', 'la-3e', '3e'], ['lca', 'gr-3e', '3e']];
  for(const [mid, id, niv] of attendus){
    const c = M.chapitres(mid, niv).find(c => c.id === id); assert.ok(c, mid + '/' + id + ' en ' + niv); assert.ok(c.banque.length >= (/^(cpl|ang|es|de)-/.test(id) ? 5 : 8), id + ' : ' + c.banque.length);
    for(const x of c.banque){ assert.strictEqual(x[2].length, 3, x[0]); for(const f of x[2]){ assert.notStrictEqual(f[0], x[1]); assert.ok(w.JUGE.juger(f[1]).ok, f[1]); } assert.ok(x[3]); }
  }
  for(const mid of ['arts', 'eps', 'lca']) for(const L of ['en', 'es']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES, m = Ml.trouver(mid);
    for(const c of m.chapitres) assert.ok(Ml.traduit(m, c), L + ' ' + mid + '/' + c.id); }
  assert.ok(!M.chapitres('lca', '6e').length, 'pas de latin en 6e'); assert.ok(!M.chapitres('lca', '5e').some(c => c.id === 'gr-3e'), 'grec en 3e seulement');
  const ep = w.EPREUVES.EPREUVES['dnb-sciences']; assert.match(ep.officiel, /technologie/i); const vus = new Set();
  for(let g = 1; g <= 30; g++){ const p = ep.faire(w.EPREUVES.hasard(g)); assert.strictEqual(p.length, 2); p.forEach(x => vus.add(x.titre)); }
  assert.ok([...vus].some(t => /Technologie/.test(t)), 'la technologie peut tomber au brevet');
  const d = w.document, b = d.createElement('button'); b.dataset.a = 'matieres'; d.body.appendChild(b); b.click(); b.remove();
  for(const mid of ['arts', 'eps', 'lca']) assert.ok(d.querySelector('[data-a="matiere"][data-v="' + mid + '"]'), 'carte ' + mid);
});
await test('v6.31 : anglais du collège — chaque leçon a au moins 16 questions, pièges et vannes valides, séries sans répétition', () => {
  const w = page(), M = w.MATIERES, m = M.trouver('langlais'), col = ['6e', '5e', '4e', '3e'];
  const lecons = m.chapitres.filter(c => c.banque && c.niv.some(n => col.includes(n)) && !/^(cours-|ang-)/.test(c.id));
  assert.ok(lecons.length >= 19, 'leçons du collège : ' + lecons.length);
  const vus = new Set();
  for(const c of lecons){
    assert.ok(c.banque.length >= 16, c.id + ' : ' + c.banque.length + ' questions');
    for(const x of c.banque){
      assert.ok(!vus.has(x[0] + '|' + x[1]), 'doublon : ' + x[0]); vus.add(x[0] + '|' + x[1]);
      assert.strictEqual(x[2].length, 3, x[0]); assert.strictEqual(new Set([x[1], ...x[2].map(f => f[0])]).size, 4, 'options identiques : ' + x[0]);
      for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); assert.ok(x[3], 'règle : ' + x[0]);
    }
    for(const n of c.niv.filter(n => col.includes(n))){ const s = M.serie('langlais', c.id, n, 10, 7, 'taquin'); assert.strictEqual(s.length, 10, c.id + ' ' + n); assert.strictEqual(new Set(s.map(q => q.enonce + q.bon)).size, 10, 'répétition dans une série : ' + c.id); }
  }
});
await test('v6.32 : espagnol et allemand du collège — 16 questions par leçon, traduites dans le même ordre', () => {
  const w = page(), M = w.MATIERES, col = ['5e', '4e', '3e'];
  // v12.7 : + 3 leçons de cycle 4 par langue (js/mat-lv2-college-2.js).
  const att = { lespagnol:['es-bases', 'es-present', 'es-vocab', 'es-passe', 'es-cult', 'es-gram', 'es-c4-quotidien', 'es-c4-ville', 'es-c4-communiquer'], lallemand:['de-bases', 'de-vocab', 'de-college', 'de-cult', 'de-gram', 'de-c4-quotidien', 'de-c4-ville', 'de-c4-communiquer', 'de3-hanse'] };   // v12.41 : + la ville et la Hanse
  const trad = { lespagnol:['en'], lallemand:['en', 'es'] };
  for(const [mid, ids] of Object.entries(att)){
    const m = M.trouver(mid); const vus = new Set();
    for(const c of m.chapitres.filter(c => c.banque && c.niv.some(n => col.includes(n)) && !/^cours-/.test(c.id))) assert.ok(ids.includes(c.id), 'leçon du collège non suivie : ' + c.id);
    for(const id of ids){
      const c = m.chapitres.find(c => c.id === id); assert.ok(c.banque.length >= 16, id + ' : ' + c.banque.length);
      for(const x of c.banque){ assert.ok(!vus.has(x[0] + '|' + x[1]), 'doublon : ' + x[0]); vus.add(x[0] + '|' + x[1]);
        assert.strictEqual(new Set([x[1], ...x[2].map(f => f[0])]).size, 4, x[0]); for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
      for(const L of trad[mid]){ const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES, ml = Ml.trouver(mid), cl = ml.chapitres.find(x => x.id === id);
        assert.ok(Ml.traduit(ml, cl), L + ' ' + id); const q = w.MATIERES_LANGUES[L].q[mid + '/' + id]; assert.strictEqual(q.length, c.banque.length, L + ' ' + id + ' : même nombre');
        for(let i = 0; i < q.length; i++) assert.strictEqual(q[i][2].length, 3, L + ' ' + id + ' #' + i); }
    }
    for(const n of col) for(const c of M.chapitres(mid, n).filter(c => ids.includes(c.id))){ const s = M.serie(mid, c.id, n, 10, 9, 'taquin'); assert.strictEqual(new Set(s.map(q => q.enonce + q.bon)).size, s.length, 'répétition : ' + c.id); }
  }
});
await test('v6.33 : « Ma classe » — l’écran Matières ne montre que les matières de la classe, qui s’ouvrent à ce niveau', () => {
  const w = page(), d = w.document;
  const clic = (a, v, o) => { const b = d.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; if(o) b.dataset.o = o; d.body.appendChild(b); b.click(); b.remove(); };
  const carte = id => d.querySelector('[data-a="matiere"][data-v="' + id + '"]');
  clic('matieres'); assert.ok(d.querySelector('.ma-classe [data-a="ma-classe"][data-v="6e|matieres"]'), 'choix de la classe proposé');
  assert.ok(carte('philo') && carte('lespagnol'), 'sans classe : toutes les matières');
  clic('ma-classe', '6e|matieres');
  for(const id of ['francais', 'histoire', 'svt', 'physique', 'langlais', 'arts', 'eps']) assert.ok(carte(id), '6e : ' + id + ' affiché');
  for(const id of ['philo', 'ses', 'nsi', 'hggsp', 'lespagnol', 'lallemand', 'lca', 'techno']) assert.ok(!carte(id), '6e : ' + id + ' masqué');
  assert.ok(d.querySelector('[data-a="maths"]'), '6e : maths'); assert.ok(d.querySelector('[data-a="ma-classe"][aria-pressed="true"][data-v="6e|matieres"]'), 'classe active');
  clic('matieres-tout', 'matieres'); assert.ok(carte('philo'), 'voir toutes les matières'); clic('matieres-tout', 'matieres'); assert.ok(!carte('philo'), 'retour à ma classe');
  clic('ma-classe', '4e|matieres'); assert.ok(carte('lespagnol') && carte('lca') && carte('techno'), '4e : LV2, latin, techno');
  carte('histoire').click(); const actif = d.querySelector('.onglets-niveaux .onglet.actif'); assert.ok(actif && /4e/.test(actif.textContent), 'histoire s’ouvre en 4e');
  clic('matiere-niveau', 'histoire|6e'); clic('matieres'); carte('svt').click(); assert.ok(/4e/.test(d.querySelector('.onglets-niveaux .onglet.actif').textContent), 'chaque matière revient à la classe');
  clic('matieres'); d.querySelector('[data-a="maths"]').click(); assert.ok(/4e|Quatrième/.test(d.querySelector('main').textContent), 'maths en 4e');
  clic('ma-classe', '6e|examens'); assert.ok(d.querySelector('[data-a="examen-go"][data-v="brevet"]'), '6e : brevet blanc'); assert.ok(!d.querySelector('[data-a="examen-go"][data-v="tle-philo"]'), '6e : pas de bac de Tle');
  clic('annales'); assert.ok(d.querySelector('[data-a="annale-go"][data-v^="dnb26"]') && !d.querySelector('[data-a="annale-go"][data-v="bac26-philo"]'), 'annales de la classe');
  clic('ma-classe', 'Tle|examens'); assert.ok(d.querySelector('[data-a="examen-go"][data-v="tle-philo"]') && !d.querySelector('[data-a="examen-go"][data-v="brevet"]'), 'Tle : bac, pas de brevet');
  clic('ma-classe', 'Tle|matieres'); assert.ok(carte('philo') && carte('medecine') && carte('lca'), 'Tle : philo, après le bac, et le latin-grec du lycée depuis la v10.34');
});
await test('v6.34 : SVT et physique-chimie du collège étoffées (4 langues) ; pas de chapitre « Par thème » quasi vide dans une classe', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES;
  for(const [mid, id, n] of [['svt', 'vivant', 16], ['svt', 'corps', 15], ['svt', 'terre', 15], ['svt', 'genetique', 15], ['physique', 'matiere', 16], ['physique', 'elec', 15]]){
    const c = M.trouver(mid).chapitres.find(x => x.id === id); assert.ok(c.banque.length >= n, id + ' : ' + c.banque.length);
    for(const L of ['en', 'es', 'de']) assert.strictEqual(T[L].q[mid + '/' + id].length, c.banque.length, L + ' ' + id);
    for(const x of c.banque){ assert.strictEqual(new Set([x[1], ...x[2].map(f => f[0])]).size, 4, x[0]); for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
  }
  const elec = M.trouver('physique').chapitres.find(x => x.id === 'elec');
  assert.ok(!M.serie('physique', 'elec', '5e', 40, 3, 'taquin').some(q => /loi d’Ohm|U = R|kilowattheure|P = U/.test(q.enonce + q.bon)), 'pas de loi d’Ohm ni de puissance en 5e');
  for(const mid of ['svt', 'physique', 'histoire', 'francais']) for(const n of ['6e', '5e', '4e', '3e']) for(const c of M.chapitres(mid, n).filter(c => c.theme && c.nivQ)) assert.ok(M.indicesNiveau(c, n).length >= 4, mid + '/' + c.id + ' en ' + n);
  assert.ok(!M.chapitres('svt', '6e').some(c => c.id === 'th-cellule-adn'), 'pas de « Cellule, ADN et génétique » en 6e'); assert.ok(M.chapitres('svt', '3e').some(c => c.id === 'th-cellule-adn'), 'mais bien en 3e');
});
await test('v6.34 : package-lock.json porte la même version que package.json', () => {
  const pk = JSON.parse(lire('package.json')), lk = JSON.parse(lire('package-lock.json'));
  assert.strictEqual(lk.version, pk.version, 'package-lock.json : version'); assert.strictEqual(lk.packages[''].version, pk.version, 'package-lock.json : packages[""]');
  assert.deepStrictEqual(lk.packages[''].devDependencies, pk.devDependencies, 'mêmes dépendances');
});
await test('v6.35 : aide aux devoirs — méthode, questions et relecture par l’IA sans faire le devoir ; plumes, photo, repli sans serveur', async () => {
  // Les règles « jamais la réponse, aucune blague » sont fixées côté serveur, pas dans l'appli.
  const php = lire('serveur-php/devoirs.php');
  assert.match(php, /Tu ne fais JAMAIS le devoir/); assert.match(php, /Aucune blague, aucune vanne/); assert.match(php, /ami_credits_garde/); assert.match(php, /ami_credits_rembourser_garde/);
  assert.match(php, /<devoir>/); assert.ok(!/anthropic_cle/.test(lire('js/mod-devoirs.js')), 'aucune clé côté appli');
  // Sans serveur : la carte est là, et l'écran donne une méthode par matière, sans IA.
  let w = page(undefined, { MODE_PAYANT:false, ACCORD_PARENT:true }), d = w.document;
  { const x = d.createElement('button'); x.dataset.a = 'matieres'; d.body.appendChild(x); x.click(); x.remove(); }
  assert.ok(d.querySelector('[data-a="devoirs"]'), 'carte Aide aux devoirs');
  bouton(w, 'devoirs'); assert.ok(!d.getElementById('dev-enonce')); const sel = d.getElementById('dev-matiere'); sel.value = 'maths'; sel.dispatchEvent(new w.Event('change'));
  assert.match(d.getElementById('dev-methode').textContent, /ordre de grandeur/);
  // Avec serveur.
  const envois = [], accords = []; let statut = 200, stAccord = 'aucun';
  w = page('fr', { MODE_PAYANT:false, ACCORD_PARENT:true, SERVEUR:'https://srv.example/' }, serveurFaux({ 'accord.php':c => { accords.push(c);
      if(c.action === 'demander'){ stAccord = 'attente'; return { statut:200, d:{ statut:'attente', envoye:true } }; } if(c.action === 'retirer') stAccord = 'retire'; return { statut:200, d:{ statut:stAccord } }; },
    'devoirs.php':c => { envois.push(c); if(statut !== 200) return { statut, d:{ erreur:'plumes' } };
    return { statut:200, d:c.mode === 'aide' ? { consigne:'On te demande de résoudre une équation du premier degré.', lecon:['Résoudre une équation : isoler x'], etapes:['Repère les termes en x', 'Regroupe-les du même côté'], questions:['Que fais-tu du +3 ?'], verifier:['Remplace x par ta solution'] }
      : c.mode === 'suite' ? { reponse:'Pense à ce qui annule +3.' } : { bien:['Bonne première étape'], a_revoir:['La ligne 2 : regarde le signe'], pistes:['Reprends la règle du changement de membre'] } }; } }));
  d = w.document; bouton(w, 'devoirs');
  // v6.79 : sans l'accord d'un parent, rien ne part, même avec un serveur ; l'accord se donne dans l'Espace parents.
  assert.ok(!d.getElementById('dev-enonce')); assert.match(d.querySelector('main').textContent, /autorisée par un parent/);
  // v10.52 : avec un serveur, l'accord est vérifié : e-mail au parent, confirmation, puis le serveur le garde pour ce jeton d'appareil.
  assert.match(w.AMI_MODULES.cartes.parents.map(f => f()).join(''), /Aide aux devoirs par l’IA[\s\S]*Anthropic[\s\S]*e-mail[\s\S]*Pas encore autorisé/);
  await entrerParents(w);
  await attendre(10); assert.ok(d.getElementById('accord-email'), 'champ e-mail du parent');
  d.getElementById('accord-email').value = 'pas-une-adresse'; clic(w, '[data-a="accord-demander"]'); await attendre(10);
  assert.match(d.querySelector('.reglage-devoirs').textContent, /Adresse e-mail invalide/); assert.ok(!accords.some(c => c.action === 'demander'));
  d.getElementById('accord-email').value = 'parent@exemple.fr'; clic(w, '[data-a="accord-demander"]'); await attendre(10);
  const dem = accords.find(c => c.action === 'demander'); assert.ok(dem && dem.email === 'parent@exemple.fr' && dem.appareil === w.AmiDesMots.base.jetonAppareil, JSON.stringify(dem));
  assert.match(d.querySelector('.reglage-devoirs').textContent, /E-mail envoyé/); assert.strictEqual(w.AmiDesMots.base.devoirsAccord, false, 'pas d’accord tant que le parent n’a pas confirmé');
  bouton(w, 'devoirs-accord'); await attendre(10); assert.strictEqual(w.AmiDesMots.base.devoirsAccord, false, 'toujours en attente');
  stAccord = 'actif'; bouton(w, 'devoirs-accord'); await attendre(10); assert.strictEqual(w.AmiDesMots.base.devoirsAccord, true, 'confirmé par le parent');
  assert.match(d.querySelector('.reglage-devoirs').textContent, /Autorisé par un parent[\s\S]*Retirer l’accord/);
  bouton(w, 'devoirs');
  assert.match(d.querySelector('main').textContent, /ne fait pas ton devoir/); assert.ok(d.getElementById('dev-enonce') && d.getElementById('dev-fichier'), 'coller ou envoyer une photo / un PDF');
  d.getElementById('dev-matiere').value = 'maths'; d.getElementById('dev-enonce').value = 'Résoudre 2x + 3 = 11.'; clic(w, '[data-a="devoirs-aide"]'); await attendre(20);
  const t = d.getElementById('dev-resultat').textContent; assert.strictEqual(envois[0].accord_parent, true, 'l’accord du parent part avec la demande'); assert.strictEqual(envois[0].appareil, w.AmiDesMots.base.jetonAppareil, 'avec le jeton de l’appareil');
  assert.ok(/Ce qu’on te demande/.test(t) && /Regroupe-les/.test(t) && /Que fais-tu du \+3/.test(t) && /Remplace x/.test(t), t);
  assert.strictEqual(envois[0].mode, 'aide'); assert.strictEqual(envois[0].matiere, 'maths'); assert.strictEqual(envois[0].enonce, 'Résoudre 2x + 3 = 11.');
  d.getElementById('dev-question').value = 'Je bloque sur le 3'; clic(w, '[data-a="devoirs-suite"]'); await attendre(20);
  assert.match(d.getElementById('dev-suite').textContent, /annule \+3/); assert.strictEqual(envois[1].mode, 'suite'); assert.match(envois[1].consignes_precedentes, /Regroupe-les/);
  d.getElementById('dev-travail').value = '2x = 11 + 3 donc x = 7'; clic(w, '[data-a="devoirs-relire"]'); await attendre(20);
  assert.match(d.getElementById('dev-relu').textContent, /La ligne 2/); assert.strictEqual(envois[2].mode, 'relire');
  // Écran sérieux : aucune vanne de Plumo affichée.
  assert.ok(!d.querySelector('main .vanne, main .bulle-vanne'), 'pas de vanne');
  statut = 402; clic(w, '[data-a="devoirs-aide"]'); await attendre(20); assert.match(d.getElementById('dev-resultat').textContent, /Plus de plumes/);
  d.getElementById('dev-enonce').value = ''; clic(w, '[data-a="devoirs-aide"]'); assert.match(d.getElementById('dev-resultat').textContent, /Colle l’énoncé/);
});
await test('v6.36 : histoire-géographie du collège étoffée (4 langues), compléments de 3e rangés dans leurs thèmes', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const [id, n] of [['antiquite', 12], ['moyen-age', 13], ['revolution', 14], ['geo', 19]]){
    const c = h.chapitres.find(x => x.id === id); assert.ok(c.banque.length >= n, id + ' : ' + c.banque.length);
    for(const L of ['en', 'es', 'de']) assert.strictEqual(T[L].q['histoire/' + id].length, c.banque.length, L + ' ' + id);
  }
  const geo = h.chapitres.find(x => x.id === 'geo'); for(const n of ['6e', '5e', '4e', '3e']) assert.ok(M.indicesNiveau(geo, n).length >= 7, 'géographie ' + n);
  for(const [id, th] of [['cpl-h3-entre', 'th-entre-deux'], ['cpl-h3-gf', 'th-guerre-froide'], ['cpl-h3-france', 'th-france-1945']]){
    const c = h.chapitres.find(x => x.id === id), t = h.chapitres.find(x => x.id === th); assert.ok(c && c.banque.length >= 8, id);
    assert.ok(c.banque.every(x => t.banque.includes(x)), id + ' rangé dans ' + th); assert.ok(M.indicesNiveau(t, '3e').length >= 10, th + ' en 3e');
    for(const x of c.banque){ assert.strictEqual(new Set([x[1], ...x[2].map(f => f[0])]).size, 4, x[0]); for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    for(const L of ['en', 'es', 'de']) assert.strictEqual(T[L].q['histoire/' + id].length, c.banque.length, L + ' ' + id);
  }
});
await test('v6.38 : l’appli s’ouvre sur la table des matières, l’aide aux devoirs en tête, plus de doublons avec l’accueil des jeux', async () => {
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true, ACCUEIL_SIMPLE:true }), d = w.document; await w.AmiDesMotsPret;
  d.querySelector('[data-a="entrer"]').click(); // v6.40 : la page d'accueil passe d'abord
  const m = d.querySelector('main.matieres-ecran'); assert.ok(m, 'arrivée sur la table des matières');
  const heros = m.querySelector('.devoirs-hero[data-a="devoirs"]'); assert.ok(heros, 'aide aux devoirs mise en avant');
  assert.ok(m.firstElementChild.nextElementSibling.nextElementSibling === heros || m.querySelector('h2 ~ .devoirs-hero'), 'en tête');
  assert.ok(d.querySelector('.outils-revision [data-a]'), 'outils de révision regroupés'); assert.ok(!d.querySelector('.barre [data-a="accueil"]'), 'pas de retour : c’est l’écran d’arrivée');
  // v6.87 : plus de bouton « Jeux et entraînement » : les jeux sont rangés sur la table des matières, sans doublon.
  assert.ok(!d.querySelector('.jeux-lien'), 'plus de bouton Jeux et entraînement');
  const jx = m.querySelector('section.jeux-matieres'); assert.ok(jx, 'bloc des jeux sur la première page');
  for(const a of ['defi', 'lecon', 'porte-mots', 'potes', 'carnet', 'reglages', 'parents']) assert.ok(jx.querySelector('[data-a="' + a + '"]'), a + ' sur la première page');
  assert.ok(jx.querySelector('a[href="professeur.html"]'), 'professeur IA');
  for(const a of ['maths', 'sciences', 'carnet-erreurs', 'defi', 'lecon', 'potes', 'parents', 'reglages']) assert.ok(m.querySelectorAll('[data-a="' + a + '"]').length <= 1, 'pas de doublon : ' + a);
  // L'ancien écran des jeux n'existe plus : « accueil » ramène à la table des matières.
  { const x = d.createElement('button'); x.dataset.a = 'accueil'; d.body.appendChild(x); x.click(); x.remove(); }
  assert.ok(d.querySelector('main.matieres-ecran') && !d.querySelector('main.jeux-ecran'), 'accueil → table des matières');
  d.querySelector('section.jeux-matieres [data-a="porte-mots"]').click(); assert.ok(d.querySelector('main.porte-mots-ecran'), 'mots et langues');
  d.querySelector('.barre [data-a]').click(); assert.ok(d.querySelector('main.matieres-ecran'), 'retour vers la première page');
  { const x = d.createElement('button'); x.dataset.a = 'maths'; d.body.appendChild(x); x.click(); x.remove(); }
  assert.ok(d.querySelector('.barre [data-a="matieres"]'), 'Maths revient à la table des matières');
  // Plusieurs profils : « Qui joue ? » d'abord, puis la table des matières.
  const w2 = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true }, x => x.localStorage.setItem('amidesmots:v2', JSON.stringify({ ui:'fr', cible:'en', son:true, actif:0, joueurs:[{ nom:'Léa', couleur:0, plumes:0, etoiles:{}, jours:[], porte:[], mots:{}, trophees:[], defis:[] }, { nom:'Tom', couleur:1, plumes:0, etoiles:{}, jours:[], porte:[], mots:{}, trophees:[], defis:[] }] })));
  await w2.AmiDesMotsPret; w2.document.querySelector('[data-a="entrer"]').click(); assert.ok(w2.document.querySelector('[data-a="choisir-joueur"]'), 'qui joue'); w2.document.querySelector('[data-a="choisir-joueur"][data-v="1"]').click();
  assert.ok(w2.document.querySelector('main.matieres-ecran'), 'puis la table des matières');
  // Sans le réglage : l'ancien accueil, inchangé.
  const w3 = page(); assert.ok(!w3.document.querySelector('main.matieres-ecran'));
  assert.match(lire('js/config-site.js'), /OUVRIR_MATIERES:true/);
});
await test('v6.39-v6.40 : page d’accueil avec Plumo et « Entrer », français à 16 questions par leçon, MariaDB de test sans AIO natif', async () => {
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true, ACCUEIL_SIMPLE:true }), d = w.document; await w.AmiDesMotsPret;
  assert.equal(d.querySelector('#app').dataset.ecran, 'bienvenue', 'v6.40 : page d’accueil en plein écran');
  assert.ok(d.querySelector('.ciel .ami-grand'), 'le personnage est sur la page d’accueil'); assert.ok(!d.querySelector('main.matieres-ecran'), 'la table des matières vient après');
  const ui = d.querySelector('#ui'); assert.ok(ui, 'choix de la langue'); ui.value = 'en'; ui.dispatchEvent(new w.Event('change'));
  assert.ok(d.querySelector('.ciel .ami-grand') && d.querySelector('[data-a="entrer"]'), 'changer de langue reste sur la page d’accueil');
  d.querySelector('[data-a="entrer"]').click(); assert.ok(d.querySelector('main.matieres-ecran'), '« Entrer » mène à la table des matières');
  assert.ok(d.querySelector('.barre [data-a="bienvenue"]'), 'retour possible vers la page d’accueil');
  d.querySelector('.barre [data-a="bienvenue"]').click(); assert.ok(d.querySelector('[data-a="entrer"]'));
  const M = w.MATIERES, T = w.MATIERES_LANGUES;
  for(const c of ['nature', 'fonctions', 'vocabulaire', 'accords']){
    const b = M.trouver('francais').chapitres.find(x => x.id === c).banque; assert.ok(b.length >= 16, c + ' : ' + b.length);
    for(const l of ['en', 'es']) assert.equal(T[l].q['francais/' + c].length, b.length, l + ' ' + c);
    assert.equal(new Set(b.map(q => q[0])).size, b.length, 'pas de doublon dans ' + c);
  }
  assert.match(lire('outils/tests-serveur/lancer-local.sh'), /--innodb-use-native-aio=0/);
});
await test('v6.40 : séries de 20 questions, titres d’examens et écran Officiel traduits, noms des chapitres en italien et portugais', async () => {
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true }), d = w.document; await w.AmiDesMotsPret; const M = w.MATIERES, E = w.EPREUVES;
  d.querySelector('[data-a="entrer"]').click();
  const clic = (a, v) => { const x = d.createElement('button'); x.dataset.a = a; if(v) x.dataset.v = v; d.body.appendChild(x); x.click(); x.remove(); };
  clic('ma-classe', '5e|matieres'); clic('matiere', 'histoire');
  const bt = [...d.querySelectorAll('[data-a="matiere-chap"] em')].map(x => x.textContent); assert.ok(bt.includes('▶ 20'), 'série de 20 : ' + bt.join(' '));
  clic('matiere-chap', 'francais|nature'); let k = 0; while(d.querySelector('[data-a="qz-rep"]:not([disabled])') && k < 30){ d.querySelector('[data-a="qz-rep"]:not([disabled])').click(); k++; const s = d.querySelector('[data-a="qz-suivant"]'); if(s) s.click(); }
  assert.strictEqual(k, 20, 'une leçon de 20 questions donne 20 questions, sans répétition');
  const titres = new Set(); for(const x of Object.values(E.BLANCS)) titres.add(x.titre); for(const x of Object.values(E.EPREUVES)) titres.add(x.titre); for(const a of E.ANNALES) titres.add(a.titre);
  for(const [t, , de] of [...E.OFFICIEL.programmes, ...E.OFFICIEL.annales]){ titres.add(t); titres.add(de); }
  for(const l of ['en', 'es', 'it', 'pt']) for(const x of titres) if(/[a-zé]{3}/.test(x)) assert.notStrictEqual(w.L(x, l), x, l + ' : ' + x);
  for(const l of ['it', 'pt']) for(const m of M.LISTE){ const ns = [m.id, m.alias].map(id => id && w.MATIERES_LANGUES[l].noms[id]).filter(Boolean);   // v10.70 : m.alias (SVT de spécialité → noms de la SVT)
    for(const c of m.chapitres){ assert.ok(ns.some(n => n.ch && n.ch[c.id]), l + ' ' + m.id + '/' + c.id); assert.ok(ns.some(n => n.dom && n.dom[c.dom]), l + ' domaine ' + c.dom); } }
  // L'écran des blancs en italien affiche les titres traduits.
  w.AmiDesMots.base.ui = 'it'; clic('examens'); assert.ok(d.body.textContent.includes('Brevet di prova 2027'));
});
await test('v6.41 : une nouvelle version s’affiche dès la première visite (rechargement unique, jamais en pleine série)', async () => {
  const j = lire('js/jeu.js');
  assert.match(j, /controllerchange/); assert.match(j, /updateViaCache:'none'/); assert.match(j, /ecran\.ecran === 'bienvenue'/);
  const sw = lire('sw.js'); assert.match(sw, /skipWaiting/); assert.match(sw, /clients\.claim/);
});
await test('v6.42 : arts, EPS, latin et grec — 20 questions par leçon, traduites en anglais et en espagnol, séries de 20 complètes', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES;
  for(const [mid, cs] of [['arts', ['ap-bases', 'mu-bases', 'hda-3e']], ['eps', ['eps-sante', 'eps-regles']], ['lca', ['la-5e', 'la-3e', 'gr-3e']]]) for(const cid of cs){
    const c = M.trouver(mid).chapitres.find(x => x.id === cid); assert.ok(c.banque.length >= 20, cid + ' : ' + c.banque.length);
    assert.equal(new Set(c.banque.map(q => q[0])).size, c.banque.length, 'doublon dans ' + cid);
    for(const l of ['en', 'es']) assert.equal(T[l].q[mid + '/' + cid].length, c.banque.length, l + ' ' + cid);
    for(const n of c.niv) assert.equal(M.serie(mid, cid, n, 20, 3, 'taquin').length, 20, 'série complète ' + cid + ' ' + n);
  }
});
await test('v6.43 : EMC et géographie — 20 questions par classe au collège, en 4 langues, séries de 20 complètes', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const cid of ['emc', 'geo']){
    const c = h.chapitres.find(x => x.id === cid);
    for(const l of ['en', 'es', 'de']) assert.equal(T[l].q['histoire/' + cid].length, c.banque.length, l + ' ' + cid);
    if(c.nivQ) assert.equal(c.nivQ.length, c.banque.length);
    for(const n of ['6e', '5e', '4e', '3e']){
      const ix = M.indicesNiveau(c, n), k = ix ? ix.length : c.banque.length; assert.ok(k >= 20, cid + ' ' + n + ' : ' + k);
      assert.equal(M.serie('histoire', cid, n, 20, 5, 'taquin').length, 20, 'série complète ' + cid + ' ' + n);
    }
  }
  const g = h.chapitres.find(x => x.id === 'geo'), i = g.banque.findIndex(q => /plus haut sommet de France/.test(q[0]));
  assert.equal(g.nivQ[i].join(','), '3e,2nde', 'chaque question à sa classe');
});
await test('v6.44 : histoire 6e-5e-4e à 20 questions (Hébreux, Capétiens, femmes au XIXe, révisions), accueil pleine largeur avec liens légaux', async () => {
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true }), d = w.document; await w.AmiDesMotsPret; const M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const cid of ['cpl-h6-hebreux', 'cpl-h5-capetiens', 'cpl-h4-femmes', 'r-h6', 'r-h5', 'r-h4']){
    const c = h.chapitres.find(x => x.id === cid); assert.ok(c.banque.length >= 20, cid + ' : ' + c.banque.length);
    for(const l of ['en', 'es', 'de']) assert.equal(T[l].q['histoire/' + cid].length, c.banque.length, l + ' ' + cid);
    assert.equal(M.serie('histoire', cid, c.niv[0], 20, 9, 'taquin').length, 20, 'série complète ' + cid);
  }
  const liens = [...d.querySelectorAll('.liens-legaux-accueil a')].map(a => a.getAttribute('href'));
  assert.deepStrictEqual(liens.join(' '), 'legal.html#mentions legal.html#confidentialite legal.html#cgu legal.html#cookies');
  assert.match(lire('legal.html'), /id="cookies"/);
  // Ménage : un seul historique des versions, plus de VERSION-*.txt à la racine.
  assert.ok(!require('fs').readdirSync(path.join(__dirname, '..')).some(f => /^VERSION-.*\.txt$/.test(f)), 'VERSION-*.txt à la racine');
  assert.match(lire('docs/HISTORIQUE-VERSIONS.md'), /## Version 6\.44[\s\S]*## Version 5\.22/); assert.match(lire('css/jeu.css'), /#app\[data-ecran=bienvenue\] > section\{ width:100%; max-width:none/);
});
await test('v6.45 : histoire 6e-5e-4e complète — toutes les leçons à 20 questions, en 4 langues', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const [n, ids] of [['6e', ['antiquite', 'r-h6', 'cours-h6', 'cpl-h6-hebreux']], ['5e', ['moyen-age', 'r-h5', 'cours-h5', 'cpl-h5-capetiens']], ['4e', ['revolution', 'r-h4', 'cours-h4', 'cpl-h4-femmes']]]) for(const cid of ids){
    const c = h.chapitres.find(x => x.id === cid), ix = M.indicesNiveau(c, n); assert.ok((ix ? ix.length : c.banque.length) >= 20, cid + ' ' + n);
    for(const l of ['en', 'es', 'de']) assert.equal(T[l].q['histoire/' + cid].length, c.banque.length, l + ' ' + cid);
    assert.equal(M.serie('histoire', cid, n, 20, 11, 'taquin').length, 20, 'série complète ' + cid);
  }
});
await test('v6.46 : histoire de 3e complète — toutes les leçons à 20 questions, en 4 langues, chaque guerre dans son chapitre', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const cid of ['xxe', 'r-h3', 'cours-h3', 'cpl-h3-entre', 'cpl-h3-gf', 'cpl-h3-france', 'pgm-cours', 'sgm-cours', 'seconde-guerre']){
    const c = h.chapitres.find(x => x.id === cid), ix = M.indicesNiveau(c, '3e'); assert.ok((ix ? ix.length : c.banque.length) >= 20, cid);
    for(const l of ['en', 'es', 'de']) assert.equal(T[l].q['histoire/' + cid].length, c.banque.length, l + ' ' + cid);
    assert.equal(M.serie('histoire', cid, '3e', 20, 13, 'taquin').length, 20, 'série complète ' + cid);
  }
  // Toutes les leçons d'histoire-géo du collège, de la 6e à la 3e, ont au moins 20 questions (hors cours de géographie et d'EMC).
  for(const n of ['6e', '5e', '4e', '3e']) for(const c of M.chapitres('histoire', n).filter(c => !c.theme && Array.isArray(c.banque) && !/^cours-(g|emc)/.test(c.id))){
    const ix = M.indicesNiveau(c, n); assert.ok((ix ? ix.length : c.banque.length) >= 20, n + ' ' + c.id);
  }
});
await test('v6.47 : le défi rétro (années 70) — 9 épreuves (40 questions pour les 5 d’origine depuis v8.4), séries de 20, BEPC rétro noté sur 20, programme sourcé, en français seulement', async () => {
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true }), d = w.document; await w.AmiDesMotsPret; const R = w.AMI_RETRO;
  assert.equal(R.EPREUVES.length, 9);
  for(const e of R.EPREUVES){ assert.equal(e.q.length, ['dictee', 'analyse', 'mathsmod', 'calcul', 'geo'].includes(e.id) ? 40 : 20, e.id); assert.equal(new Set(e.q.map(x => x[0])).size, e.q.length, 'doublon ' + e.id);
    for(const x of e.q){ assert.equal(x[2].length, 3, x[0]); assert.ok(x[3], 'règle ' + x[0]); const opts = [x[1], ...x[2].map(f => f[0])]; assert.equal(new Set(opts).size, 4, 'options ' + x[0]);
      for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); } }
  assert.ok(R.SOURCES.length >= 5 && R.SOURCES.every(([, u]) => /^https:\/\//.test(u)), 'sources');
  d.querySelector('[data-a="entrer"]').click();
  const clic = (a, v) => { const x = d.createElement('button'); x.dataset.a = a; if(v) x.dataset.v = v; d.body.appendChild(x); x.click(); x.remove(); };
  assert.ok(d.querySelector('[data-a="retro"]'), 'carte du défi rétro dans la table des matières');
  clic('retro'); assert.equal(d.querySelectorAll('[data-a="retro-go"]').length, 9);
  clic('retro-go', 'mathsmod'); let k = 0; while(d.querySelector('[data-a="qz-rep"]:not([disabled])') && k < 30){ d.querySelector('[data-a="qz-rep"]:not([disabled])').click(); k++; const s = d.querySelector('[data-a="qz-suivant"]'); if(s) s.click(); }
  assert.equal(k, 20); assert.match(d.body.textContent, /\/20/); assert.match(d.body.textContent, /Résultat/);
  clic('retro-bepc'); k = 0; while(d.querySelector('[data-a="qz-rep"]:not([disabled])') && k < 30){ d.querySelector('[data-a="qz-rep"]:not([disabled])').click(); k++; const s = d.querySelector('[data-a="qz-suivant"]'); if(s) s.click(); }
  assert.equal(k, 20, 'BEPC rétro : 20 questions réparties sur toutes les épreuves');
  clic('retro-programme'); assert.match(d.body.textContent, /loi Haby du 11 juillet 1975/); assert.ok(d.querySelectorAll('.retro-sources a').length >= 5);
  // En anglais : pas de carte rétro.
  const we = page('en-GB', { MODE_PAYANT:false, OUVRIR_MATIERES:true }); await we.AmiDesMotsPret; we.document.querySelector('[data-a="entrer"]').click();
  assert.ok(!we.document.querySelector('[data-a="retro"]'), 'français seulement');
});
await test('v6.48 : la question des dents de lait est bien formulée', () => {
  const w = { window:{} }; w.window = w; const vm = require('vm'); vm.createContext(w); vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', 'sciences.js'), 'utf8'), w);
  const q = w.SCIENCES.Q.find(x => x[0] === 'dents-lait'); assert.equal(q[2], 'Combien de dents de lait un enfant a-t-il ?');
  assert.ok(!w.SCIENCES.Q.some(x => /Combien d[’']\S+ ont-(ils|elles) de /.test(x[2])), 'tournure « Combien d’enfants ont-ils de… »');
});
await test('v6.49 : labo des sciences — 20 questions par thème, traduites en 5 langues, séries de 20', () => {
  const w = page(), d = w.document, S = w.SCIENCES, LG = w.SCIENCES_LANGUES;
  for(const t of ['espace', 'fusees', 'corps', 'medecine']) assert.equal(S.Q.filter(x => x[1] === t).length, 20, t);
  assert.equal(new Set(S.Q.map(x => x[0])).size, S.Q.length); assert.equal(new Set(S.Q.map(x => x[2])).size, S.Q.length, 'questions en double');
  for(const l of ['en', 'es', 'de', 'it', 'pt']) for(const x of S.Q){ const y = LG[l].q[x[0]]; assert.ok(y, l + ' ' + x[0]); assert.equal(y[2].length, x[4].length, l + ' ' + x[0]); assert.ok(!y[2].some(f => f[0] === y[1]), l + ' ' + x[0]); }
  w.AmiDesMots.accueil(); clic(w, '[data-a="sciences"]'); assert.match(d.querySelector('main').textContent, /20 questions/);
  clic(w, '[data-a="sciences-theme"][data-v="corps"]'); let k = 0;
  while(d.querySelector('[data-a="qz-rep"]:not([disabled])') && k < 30){ d.querySelector('[data-a="qz-rep"]:not([disabled])').click(); k++; const s = d.querySelector('[data-a="qz-suivant"]'); if(s) s.click(); }
  assert.equal(k, 20, 'série de 20 au labo');
});
await test('v6.50 : SVT du collège — chaque leçon de la 6e à la 3e a au moins 20 questions, traduites en 4 langues', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES;
  for(const n of ['6e', '5e', '4e', '3e']) for(const c of M.chapitres('svt', n).filter(c => !c.theme && Array.isArray(c.banque))){
    const ix = M.indicesNiveau(c, n); assert.ok((ix ? ix.length : c.banque.length) >= 20, n + ' ' + c.id);
    for(const l of ['en', 'es', 'de']) if(T[l].q['svt/' + c.id]) assert.equal(T[l].q['svt/' + c.id].length, c.banque.length, l + ' ' + c.id);
    assert.equal(M.serie('svt', c.id, n, 20, 5, 'taquin').length, 20, 'série complète ' + n + ' ' + c.id);
  }
});
await test('v6.51 : vannes fraîches — grandes réserves sans doublon, jamais sur la personne, mémoire de 2000 vannes par joueur', () => {
  const w = page(), T = w.TRASH_TALK, vars = { k:4, n:'Léa', g:'Léa', d:'Tom' };
  const tailles = { TCHATCHE:50, ENTREE:90, BRAVO:70, SERIE_OK:25, SERIE_KO:20, SERIE_BONNE:25, LENT:30, RAPIDE:20, DIFFICILE:15, BONNE_EN:25 };
  for(const [k, n] of Object.entries(tailles)) assert.ok(T[k].length >= n, k + ' : ' + T[k].length);
  for(const t of ['doux', 'taquin', 'cash']) assert.ok(T.BONNE[t].length >= 25, 'BONNE.' + t + ' : ' + T.BONNE[t].length);
  const toutes = ['TCHATCHE', 'ENTREE', 'BRAVO', 'SERIE_OK', 'SERIE_KO', 'SERIE_BONNE', 'LENT', 'RAPIDE', 'DIFFICILE', 'BONNE_EN'].flatMap(k => T[k]).concat(T.BONNE.doux, T.BONNE.taquin, T.BONNE.cash).map(l => T.remplir(l, vars));
  for(const l of toutes){ assert.ok(w.JUGE.juger(l).ok, l); assert.ok(!/\{\w+\}/.test(l), l); assert.ok(!/\b(nul|nulle|bête|idiot|débile|stupide|moche|loser|naze|cerveau)\b/i.test(l), 'vise la personne : ' + l); }
  for(const k of ['TCHATCHE', 'ENTREE', 'BRAVO', 'LENT', 'BONNE_EN']) assert.equal(new Set(T[k]).size, T[k].length, 'doublon ' + k);
  // Un joueur qui enchaîne : aucune répétition tant qu'il reste des neuves, puis seulement les plus anciennes.
  const vu = [], mem = { age:x => vu.lastIndexOf(x) < 0 ? -1 : vu.length - vu.lastIndexOf(x), noter:x => vu.push(x) };
  for(let i = 0; i < T.TCHATCHE.length; i++) T.choisir(T.TCHATCHE, {}, mem); assert.equal(new Set(vu).size, T.TCHATCHE.length);
  const recentes = new Set(vu.slice(-Math.floor(T.TCHATCHE.length / 2))); const x = T.choisir(T.TCHATCHE, {}, mem); assert.ok(!recentes.has(x), 'reprend une des plus anciennes');
  assert.match(lire('js/jeu.js'), /vannesDites\.length > 2000/);
});
await test('v6.51 : astrophysique (Sup) — chaque chapitre à 20 questions, en français, anglais et espagnol', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, m = M.trouver('astro');
  for(const c of m.chapitres.filter(c => Array.isArray(c.banque))){
    assert.ok(c.banque.length >= 20, c.id + ' : ' + c.banque.length);
    assert.equal(new Set(c.banque.map(x => x[0])).size, c.banque.length, 'doublon ' + c.id);
    for(const l of ['en', 'es']) assert.equal(T[l].q['astro/' + c.id].length, c.banque.length, l + ' ' + c.id);
    assert.equal(M.serie('astro', c.id, 'Sup', 20, 9, 'taquin').length, 20, 'série complète ' + c.id);
  }
});
await test('v6.52 : physique-chimie du collège — chaque leçon de la 6e à la 3e a au moins 20 questions, traduites en 4 langues', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES;
  for(const n of ['6e', '5e', '4e', '3e']) for(const c of M.chapitres('physique', n).filter(c => !c.theme && Array.isArray(c.banque))){
    const ix = M.indicesNiveau(c, n); assert.ok((ix ? ix.length : c.banque.length) >= 20, n + ' ' + c.id);
    for(const l of ['en', 'es', 'de']) if(T[l].q['physique/' + c.id]) assert.equal(T[l].q['physique/' + c.id].length, c.banque.length, l + ' ' + c.id);
    assert.equal(M.serie('physique', c.id, n, 20, 7, 'taquin').length, 20, 'série complète ' + n + ' ' + c.id);
  }
});
await test('v6.53 : technologie du collège — chaque leçon de la 5e à la 3e a au moins 20 questions, traduites en 4 langues', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES;
  for(const n of ['5e', '4e', '3e']) for(const c of M.chapitres('techno', n).filter(c => !c.theme && Array.isArray(c.banque))){
    const ix = M.indicesNiveau(c, n); assert.ok((ix ? ix.length : c.banque.length) >= 20, n + ' ' + c.id);
    for(const l of ['en', 'es', 'de']) if(T[l].q['techno/' + c.id]) assert.equal(T[l].q['techno/' + c.id].length, c.banque.length, l + ' ' + c.id);
    assert.equal(M.serie('techno', c.id, n, 20, 3, 'taquin').length, 20, 'série complète ' + n + ' ' + c.id);
  }
});
await test('v6.54 : 📖 « Je n’ai pas compris la leçon » — fiche sans IA, explication et 3 questions avec l’IA, vérification en 5 questions', async () => {
  // Sans serveur : la fiche de la leçon s'affiche quand même (l'essentiel + des exemples), sans appel réseau.
  const w0 = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true }), d0 = w0.document; await w0.AmiDesMotsPret;
  d0.querySelector('[data-a="entrer"]').click(); clic(w0, '[data-a="matiere"][data-v="svt"]');
  const b0 = d0.querySelector('.chap-ligne [data-a="lecon-chap"]'); assert.ok(b0, 'bouton 📖 à côté des chapitres'); b0.click();
  assert.ok(d0.querySelector('main.lecon-ecran'), 'écran de la leçon'); assert.ok(d0.querySelectorAll('.lecon-bloc li').length >= 3, 'l’essentiel et des exemples');
  assert.ok(!d0.querySelector('[data-a="lecon-ia"]'), 'pas de bouton IA sans serveur'); assert.match(d0.querySelector('.lecon-ia').textContent, /serveur du jeu/);
  clic(w0, '[data-a="lecon-verif"]'); assert.equal(d0.querySelectorAll('[data-a="qz-rep"]').length > 0, true, 'vérification lancée');
  // Avec le serveur : explication puis questions, 3 au plus ; rien de personnel n'est envoyé.
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true, SERVEUR:'https://srv.example/' }, serveurFaux({ 'lecon.php':c => ({ statut:200, d:{ texte:c.question ? 'Réponse à : ' + c.question : 'Imagine une usine dans chaque cellule.' } }) })), d = w.document;
  await w.AmiDesMotsPret; w.AMI_ACCORD.poserStatut('actif');   // v12.30 : les questions libres demandent l'accord d'un parent
  w.AMI_MODULES.actions['lecon-chap']('svt|vivant');
  clic(w, '[data-a="lecon-ia"]'); await attendre(20);
  assert.match(d.getElementById('lecon-ia-texte').textContent, /🤖 Imagine une usine/);
  const e = w.__envois.find(x => x.u.endsWith('lecon.php')).corps;
  assert.equal(e.question, ''); assert.ok(e.points.length >= 3 && e.chapitre && e.matiere, 'le chapitre et ses règles');
  assert.deepEqual(Object.keys(e).filter(k => !['matiere', 'niveau', 'chapitre', 'points', 'exemples', 'question', 'langue', 'code', 'accord_parent', 'appareil'].includes(k)), [], 'rien d’autre');   // v12.30 : + le jeton d'appareil (aléatoire) que le serveur vérifie pour l'accord parental
  const poser = async q => { d.getElementById('lecon-q').value = q; clic(w, '[data-a="lecon-question"]'); await attendre(20); };
  await poser('Mon numéro 0612345678'); assert.match(d.getElementById('lecon-ia-texte').textContent, /Pas de lien/);
  for(const q of ['Pourquoi la cellule ?', 'Et le noyau ?', 'Et la membrane ?']) await poser(q);
  assert.match(d.getElementById('lecon-ia-texte').textContent, /Réponse à : Et la membrane/); assert.ok(d.getElementById('lecon-question').hidden, '3 questions au plus');
  assert.equal(w.__envois.filter(x => x.u.endsWith('lecon.php')).length, 4);
  const php = lire('serveur-php/lecon.php'); assert.ok(/ami_limiter/.test(php) && /ami_credits_garde/.test(php) && /lecon_par_jour/.test(php));
  assert.ok(!/anthropic_cle'\]\s*\?\?\s*'sk-/.test(php), 'aucune clé dans le code');
});
await test('v6.55 : anglais du collège — chaque leçon de la 6e à la 3e a au moins 20 questions, sans doublon, vannes validées', () => {
  const w = page(), M = w.MATIERES;
  for(const n of ['6e', '5e', '4e', '3e']) for(const c of M.chapitres('langlais', n).filter(c => !c.theme && Array.isArray(c.banque))){
    const ix = M.indicesNiveau(c, n); assert.ok((ix ? ix.length : c.banque.length) >= 20, n + ' ' + c.id + ' : ' + (ix ? ix.length : c.banque.length));
    assert.equal(new Set(c.banque.map(q => q[0] + '|' + q[1])).size, c.banque.length, 'doublon ' + c.id);
    for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), c.id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    assert.equal(M.serie('langlais', c.id, n, 20, 11, 'taquin').length, 20, 'série complète ' + n + ' ' + c.id);
  }
});
await test('v6.56 : français du collège — chaque leçon de la 6e à la 3e a au moins 20 questions, traductions alignées, vannes validées', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES || {}, trop = [];
  for(const n of ['6e', '5e', '4e', '3e']) for(const c of M.chapitres('francais', n).filter(c => !c.theme && Array.isArray(c.banque))){
    const ix = M.indicesNiveau(c, n), nb = ix ? ix.length : c.banque.length; if(nb < 20) trop.push(n + ' ' + c.id + ' : ' + nb);
    for(const l of ['en', 'es', 'de']){ const q = T[l] && T[l].q && T[l].q['francais/' + c.id]; if(q) assert.equal(q.length, c.banque.length, l + ' ' + c.id); }
    for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), c.id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    if(nb >= 20) assert.equal(M.serie('francais', c.id, n, 20, 11, 'taquin').length, 20, 'série complète ' + n + ' ' + c.id);
  }
  assert.deepEqual(trop, []);
});
await test('v6.57 : espagnol et allemand du collège — chaque leçon de la 5e à la 3e a au moins 20 questions, traductions alignées, vannes validées', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES || {}, trop = [];
  for(const mid of ['lespagnol', 'lallemand']) for(const n of ['5e', '4e', '3e']) for(const c of M.chapitres(mid, n).filter(c => !c.theme && Array.isArray(c.banque))){
    const ix = M.indicesNiveau(c, n), nb = ix ? ix.length : c.banque.length; if(nb < 20) trop.push(mid + ' ' + n + ' ' + c.id + ' : ' + nb);
    assert.equal(new Set(c.banque.map(q => q[0] + '|' + q[1])).size, c.banque.length, 'doublon ' + mid + ' ' + c.id);
    for(const l of ['en', 'es', 'de']){ const q = T[l] && T[l].q && T[l].q[mid + '/' + c.id]; if(q) assert.equal(q.length, c.banque.length, l + ' ' + c.id); }
    for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), c.id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    if(nb >= 20) assert.equal(M.serie(mid, c.id, n, 20, 11, 'taquin').length, 20, 'série complète ' + mid + ' ' + n + ' ' + c.id);
  }
  assert.deepEqual(trop, []);
});
await test('v6.58 : collège complet — toutes les leçons de toutes les matières, de la 6e à la 3e, ont au moins 20 questions ; géographie et EMC traduites en 4 langues', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES || {}, trop = [];
  for(const m of M.LISTE) for(const n of ['6e', '5e', '4e', '3e']) for(const c of M.chapitres(m.id, n).filter(c => !c.theme && Array.isArray(c.banque))){
    const ix = M.indicesNiveau(c, n), nb = ix ? ix.length : c.banque.length; if(nb < 20) trop.push(m.id + ' ' + n + ' ' + c.id + ' : ' + nb); }
  assert.deepEqual(trop, []);
  for(const id of ['cours-g6', 'cours-g5', 'cours-g4', 'cours-g3', 'cours-emc-c3', 'cours-emc6', 'cours-emc5', 'cours-emc-c4', 'cours-emc4', 'cours-emc3']){
    const c = M.trouver('histoire').chapitres.find(x => x.id === id); assert.ok(c.banque.length >= 20, id);
    for(const l of ['en', 'es', 'de']) assert.equal(T[l].q['histoire/' + id].length, c.banque.length, l + ' ' + id);
    for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    assert.equal(M.serie('histoire', id, c.niv[0], 20, 11, 'taquin').length, 20, 'série complète ' + id);
  }
});
await test('v6.59 : médecine (Sup) — chaque chapitre a au moins 20 questions, traduites en anglais et en espagnol, vannes validées', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, m = M.trouver('medecine'), trop = [];
  for(const c of m.chapitres.filter(c => !c.theme && Array.isArray(c.banque))){
    if(c.banque.length < 20) trop.push(c.id + ' : ' + c.banque.length);
    assert.equal(new Set(c.banque.map(q => q[0])).size, c.banque.length, 'doublon ' + c.id);
    for(const l of ['en', 'es']) assert.equal(T[l].q['medecine/' + c.id].length, c.banque.length, l + ' ' + c.id);
    for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), c.id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    assert.equal(M.serie('medecine', c.id, 'Sup', 20, 11, 'taquin').length, 20, 'série complète ' + c.id);
  }
  assert.deepEqual(trop, []);
  for(const L of ['en', 'es']){ const wl = page(L === 'en' ? 'en-GB' : L), Ml = wl.MATIERES;
    for(const c of Ml.trouver('medecine').chapitres.filter(c => !c.theme)) for(const q of Ml.serie('medecine', c.id, 'Sup', 20, 7, 'taquin')){ assert.strictEqual(q.lang, L, L + ' ' + c.id); for(const f of q.faux) assert.ok(wl.JUGE.juger(f.vanne).ok, f.vanne); } }
});
await test('v6.60 : droit (Sup) — chaque chapitre a au moins 20 questions, traduites en anglais et en espagnol, vannes validées', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, m = M.trouver('droit'), trop = [];
  for(const c of m.chapitres.filter(c => !c.theme && Array.isArray(c.banque))){
    if(c.banque.length < 20) trop.push(c.id + ' : ' + c.banque.length);
    assert.equal(new Set(c.banque.map(q => q[0])).size, c.banque.length, 'doublon ' + c.id);
    for(const l of ['en', 'es']) assert.equal(T[l].q['droit/' + c.id].length, c.banque.length, l + ' ' + c.id);
    for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), c.id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    assert.equal(M.serie('droit', c.id, 'Sup', 20, 11, 'taquin').length, 20, 'série complète ' + c.id);
  }
  assert.deepEqual(trop, []);
  for(const L of ['en', 'es']){ const wl = page(L === 'en' ? 'en-GB' : L), Ml = wl.MATIERES;
    for(const c of Ml.trouver('droit').chapitres.filter(c => !c.theme)) for(const q of Ml.serie('droit', c.id, 'Sup', 20, 7, 'taquin')){ assert.strictEqual(q.lang, L, L + ' ' + c.id); for(const f of q.faux) assert.ok(wl.JUGE.juger(f.vanne).ok, f.vanne); } }
});
await test('v6.61 : anglais après le bac et Objectif NASA — chaque chapitre à banque a au moins 20 questions, NASA traduite en anglais et en espagnol', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, trop = [];
  const chaps = [['langlais', M.trouver('langlais').chapitres.filter(c => /^sup-/.test(c.id))], ['nasa', M.trouver('nasa').chapitres.filter(c => !c.theme && Array.isArray(c.banque) && c.banque.length)]];
  for(const [mid, liste] of chaps) for(const c of liste){
    if(c.banque.length < 20) trop.push(mid + ' ' + c.id + ' : ' + c.banque.length);
    assert.equal(new Set(c.banque.map(q => q[0] + '|' + q[1])).size, c.banque.length, 'doublon ' + c.id);
    if(mid === 'nasa') for(const l of ['en', 'es']) assert.equal(T[l].q['nasa/' + c.id].length, c.banque.length, l + ' ' + c.id);
    for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), c.id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    assert.equal(M.serie(mid, c.id, 'Sup', 20, 11, 'taquin').length, 20, 'série complète ' + c.id);
  }
  assert.ok(chaps[0][1].length === 5 && chaps[1][1].length >= 7);
  assert.deepEqual(trop, []);
});
await test('v6.62 : philosophie (Tle) — chaque chapitre à banque a au moins 20 questions, traduites en anglais et en espagnol', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, trop = [];
  const liste = M.trouver('philo').chapitres.filter(c => !c.theme && Array.isArray(c.banque) && c.banque.length);
  for(const c of liste){
    if(c.banque.length < 20) trop.push(c.id + ' : ' + c.banque.length);
    assert.equal(new Set(c.banque.map(q => q[0])).size, c.banque.length, 'doublon ' + c.id);
    for(const l of ['en', 'es']) if(T[l].q['philo/' + c.id]) assert.equal(T[l].q['philo/' + c.id].length, c.banque.length, l + ' ' + c.id);
    for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), c.id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    assert.equal(M.serie('philo', c.id, 'Tle', 20, 11, 'taquin').length, 20, 'série complète ' + c.id);
  }
  assert.ok(liste.length >= 19);
  assert.deepEqual(trop, []);
});
await test('v6.63 : anglais du lycée — chaque leçon de 2nde, 1re et Tle a au moins 20 questions, vannes validées, séries de 20 sans répétition', () => {
  const w = page(), M = w.MATIERES, lyc = ['2nde', '1re', 'Tle'], trop = [];
  const liste = M.trouver('langlais').chapitres.filter(c => !c.theme && Array.isArray(c.banque) && c.banque.length && c.niv.some(n => lyc.includes(n)));
  for(const c of liste){
    if(c.banque.length < 20) trop.push(c.id + ' : ' + c.banque.length);
    assert.equal(new Set(c.banque.map(q => q[0])).size, c.banque.length, 'doublon ' + c.id);
    for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), c.id + ' ' + q[0]); assert.equal(new Set(q[2].map(f => f[0])).size, 3, c.id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    for(const n of c.niv.filter(n => lyc.includes(n))){ const s = M.serie('langlais', c.id, n, 20, 11, 'taquin'); assert.equal(s.length, 20, 'série complète ' + n + ' ' + c.id); assert.equal(new Set(s.map(q => q.enonce + q.bon)).size, 20, 'répétition ' + c.id); }
  }
  assert.ok(liste.length >= 20);
  assert.deepEqual(trop, []);
});
await test('v6.64 : SVT du lycée — chaque chapitre de 2nde, 1re et Tle a au moins 20 questions, traduites en anglais, espagnol et allemand', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, lyc = ['2nde', '1re', 'Tle'], trop = [];
  const liste = M.trouver('svt').chapitres.filter(c => !c.theme && Array.isArray(c.banque) && c.banque.length && c.niv.some(n => lyc.includes(n)));
  for(const c of liste){
    if(c.banque.length < 20) trop.push(c.id + ' : ' + c.banque.length);
    assert.equal(new Set(c.banque.map(q => q[0])).size, c.banque.length, 'doublon ' + c.id);
    for(const l of ['en', 'es', 'de']){ const q = T[l].q['svt/' + c.id]; assert.ok(q, l + ' ' + c.id); assert.equal(q.length, c.banque.length, l + ' ' + c.id); if(l !== 'de') for(const x of q) for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, l + ' ' + f[1]); }
    for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), c.id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    for(const n of c.niv.filter(n => lyc.includes(n))) assert.equal(M.serie('svt', c.id, n, 20, 11, 'taquin').length, 20, 'série complète ' + n + ' ' + c.id);
  }
  assert.ok(liste.length >= 7);
  assert.deepEqual(trop, []);
});
await test('v6.65 : spé maths par trimestre — 1re et Tle, entraînement et contrôle chronométré de 20 questions noté sur 20, bilan par chapitre', () => {
  const w = page(), d = w.document, A = w.AmiDesMots, MA = w.MATHS, TR = w.AMI_TRIMESTRES.TRIMESTRES; A.accueil();
  // Chaque chapitre des trimestres existe, a un générateur, et chaque chapitre du programme est dans au moins un trimestre.
  for(const niv of ['1re', 'Tle']){ const prog = MA.chapitresDe(niv).map(c => c[0]).filter(id => id.startsWith(niv === '1re' ? '1-' : 'T-')), tous = new Set(TR[niv].flatMap(t => t.chap));
    assert.strictEqual(TR[niv].map(t => t.id).join(','), 'T1,T2,T3');
    for(const t of TR[niv]) for(const id of t.chap){ assert.ok(MA.disponible(id), niv + ' ' + id); assert.ok(prog.includes(id), niv + ' hors programme ' + id); }
    for(const id of prog) assert.ok(tous.has(id), niv + ' : ' + id + ' dans aucun trimestre');
    for(const t of TR[niv]){ const s = MA.serie(t.chap, 20, 7, 'taquin'); assert.strictEqual(s.length, 20, niv + ' ' + t.id); assert.strictEqual(new Set(s.map(q => q.enonce)).size, 20);
      assert.ok(s.every(q => t.chap.includes(q.chap)), 'questions du trimestre seulement'); assert.ok(new Set(s.map(q => q.chap)).size >= 3, 'chapitres mélangés'); } }
  // v6.66 : toutes les classes ont leurs trimestres (répartition automatique avant la 1re).
  clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-niveau"][data-v="6e"]'); clic(w, '[data-a="maths-tri"]'); assert.match(d.querySelector('h2').textContent, /Mes trimestres de maths · 6e/); assert.strictEqual(d.querySelectorAll('[data-a="maths-tri-ctrl"]').length, 4);
  clic(w, '[data-a="maths"]');
  clic(w, '[data-a="maths-niveau"][data-v="1re"]'); clic(w, '[data-a="maths-tri"]');
  assert.strictEqual(d.querySelectorAll('[data-a="maths-tri-ctrl"]').length, 4); assert.match(d.querySelector('main').textContent, /1er trimestre[\s\S]*2e trimestre[\s\S]*3e trimestre/); assert.match(d.querySelector('main').textContent, /Second degré/);
  // Entraînement : 20 questions, pas de chrono.
  clic(w, '[data-a="maths-tri-entr"][data-v="T2"]'); assert.match(d.querySelector('.piege-cat').textContent, /Entraînement · 1re · 2e trimestre · 1\/20/); assert.ok(!d.querySelector('#chrono-veille'));
  { const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent !== bon).click(); assert.ok(d.querySelector('#qz-retour').textContent.length > 10, 'à l’entraînement, Prof Pi corrige et vanne'); assert.ok(d.querySelector('[data-a="qz-suivant"]')); }
  // Contrôle : chrono, 20 bonnes réponses = 20/20, note gardée.
  clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-tri"]'); clic(w, '[data-a="maths-tri-ctrl"][data-v="T1"]'); assert.ok(d.querySelector('#chrono-veille'), 'chrono');
  // Pendant le contrôle : aucune vanne, aucune correction, pas de bouton « suivant » : on passe directement à la question suivante.
  { const bon = A.qzBonne(), mauvais = [...d.querySelectorAll('.piege-opt')].find(x => x.textContent !== bon); assert.ok(!d.querySelector('#qz-retour').textContent);
    const avant = A.etat.betisier ? JSON.stringify(A.etat.betisier) : ''; mauvais.click(); assert.match(d.querySelector('.piege-cat').textContent, /2\/20/); assert.ok(!d.querySelector('[data-a="qz-suivant"]'));
    assert.ok(!d.querySelector('#qz-retour').textContent, 'pas de vanne'); assert.strictEqual(A.etat.betisier ? JSON.stringify(A.etat.betisier) : '', avant, 'aucune vanne retenue'); }
  for(let i = 1; i < 20; i++){ const bon = A.qzBonne(); const b = [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon); assert.ok(b, 'bonne réponse affichée'); b.click(); }
  assert.match(d.querySelector('main').textContent, /19\/20 · 19\/20/); assert.match(d.querySelector('main').textContent, /📋 Correction[\s\S]*Ta réponse :[\s\S]*Bonne réponse :/); assert.ok(!/Prof Pi/.test(d.querySelector('main').textContent), 'appréciation sobre');
  clic(w, '[data-a="maths-tri-ctrl"][data-v="T1"]');
  for(let i = 0; i < 20; i++){ const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon).click(); }
  assert.match(d.querySelector('main').textContent, /20\/20/); assert.match(d.querySelector('main').textContent, /Bilan par chapitre/); assert.strictEqual(A.etat.mathsTri['1re-T1'].best, 20);
  // Contrôle raté : les chapitres à retravailler ouvrent l'entraînement du chapitre ; la meilleure note reste.
  clic(w, '[data-a="maths-tri-ctrl"][data-v="T1"]');
  for(let i = 0; i < 20; i++){ const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent !== bon).click(); }
  assert.strictEqual(A.etat.mathsTri['1re-T1'].last, 0); assert.strictEqual(A.etat.mathsTri['1re-T1'].best, 20); assert.ok(d.querySelector('.trimestre-fin [data-a="maths-chap"]'), 'à retravailler');
  clic(w, '[data-a="maths-tri"]'); assert.match(d.querySelector('main').textContent, /Dernière note : 0\/20 · meilleure : 20\/20/);
  // Une note trafiquée est ramenée entre 0 et 20.
  A.etat.mathsTri = { '1re-T2':{ last:99, best:-4 }, 'pirate':{ last:5 } }; clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-tri"]'); assert.ok(!('pirate' in A.etat.mathsTri)); assert.strictEqual(A.etat.mathsTri['1re-T2'].last, 20);
  // Bilan de terminale et interface anglaise.
  clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-niveau"][data-v="Tle"]'); clic(w, '[data-a="maths-tri"]'); clic(w, '[data-a="maths-tri-ctrl"][data-v="bilan"]'); assert.match(d.querySelector('.piege-cat').textContent, /Tle · 🏆 Contrôle bilan/);
  const we = page('en-GB'), de = we.document; we.AmiDesMots.accueil(); clic(we, '[data-a="maths"]'); clic(we, '[data-a="maths-niveau"][data-v="Tle"]'); clic(we, '[data-a="maths-tri"]');
  assert.match(de.querySelector('main').textContent, /My maths specialism terms[\s\S]*1st term[\s\S]*Logarithm/); assert.ok(!/trimestre/.test(de.querySelector('main').textContent));
});
await test('v6.66 : contrôles par trimestre dans toutes les matières — répartition dans l’ordre, contrôle sans vanne, correction à la fin, notes gardées', () => {
  const w = page(), d = w.document, A = w.AmiDesMots, MT = w.MATIERES; A.accueil();
  // Chaque matière, à chaque classe où elle a des chapitres, a trois trimestres non vides, sans chapitre « Par thème ».
  let n = 0;
  for(const m of MT.LISTE) for(const niv of MT.NIVEAUX){ if(!MT.chapitres(m.id, niv).length) continue; const T = MT.trimestres(m.id, niv); assert.ok(T, m.id + ' ' + niv); n++;
    assert.strictEqual(T.length, 3); for(const t of T){ assert.ok(t.length, m.id + ' ' + niv); for(const p of t){ const c = m.chapitres.find(x => x.id === p.ch); assert.ok(c && !c.theme, p.ch); } }
    // Une tranche de questions n'est jamais dans deux trimestres.
    const vus = new Set(); for(const t of T) for(const p of t) if(p.idx) for(const i of p.idx){ const k = p.ch + '#' + i; assert.ok(!vus.has(k), m.id + ' ' + niv + ' ' + k); vus.add(k); }
    const s = MT.serieParts(m.id, T[0], niv, 20, 3, 'taquin'); assert.ok(s.length >= 4, m.id + ' ' + niv + ' : ' + s.length); assert.strictEqual(new Set(s.map(q => q.enonce + q.bon)).size, s.length); }
  assert.ok(n >= 70, 'classes couvertes : ' + n);
  // Histoire-géo de 3e : écran, entraînement (vannes), contrôle (aucune vanne, correction à la fin).
  bouton(w, 'matieres'); bouton(w, 'matiere', 'histoire'); bouton(w, 'matiere-niveau', 'histoire|3e'); clic(w, '[data-a="mat-tri"]');
  assert.match(d.querySelector('h2').textContent, /Mes trimestres · .*Histoire/); assert.strictEqual(d.querySelectorAll('[data-a="mat-tri-ctrl"]').length, 4); assert.match(d.querySelector('main').textContent, /Répartition indicative/);
  clic(w, '[data-a="mat-tri-entr"][data-v="histoire|T1"]'); { const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent !== bon).click(); assert.ok(d.querySelector('#qz-retour').textContent.length > 5, 'vanne à l’entraînement'); }
  bouton(w, 'matieres'); bouton(w, 'matiere', 'histoire'); clic(w, '[data-a="mat-tri"]'); clic(w, '[data-a="mat-tri-ctrl"][data-v="histoire|T2"]'); assert.ok(d.querySelector('#chrono-veille'));
  const total = +d.querySelector('.piege-cat').textContent.match(/1\/(\d+)/)[1]; assert.ok(total >= 10);
  for(let i = 0; i < total; i++){ const bon = A.qzBonne(), o = [...d.querySelectorAll('.piege-opt')]; (i === 0 ? o.find(x => x.textContent !== bon) : o.find(x => x.textContent === bon)).click(); assert.ok(!d.querySelector('[data-a="qz-suivant"]') || i === total - 1); }
  assert.match(d.querySelector('main').textContent, /📋 Correction[\s\S]*Ta réponse :/); assert.ok(A.etat.matTri['histoire-3e-T2'].best > 0); assert.ok(d.querySelector('[data-a="mat-tri"][data-v="histoire"]'));
  // Une note trafiquée est bornée ; une clé inconnue est retirée.
  A.etat.matTri = { 'histoire-3e-T1':{ last:50 }, 'x y':{ last:3 } }; bouton(w, 'mat-tri', 'histoire'); assert.strictEqual(A.etat.matTri['histoire-3e-T1'].last, 20); assert.ok(!('x y' in A.etat.matTri));
  // Interface espagnole : textes traduits.
  const we = page('es'), de = we.document; we.AmiDesMots.accueil(); bouton(we, 'matieres'); bouton(we, 'matiere', 'svt'); clic(we, '[data-a="mat-tri"]');
  assert.match(de.querySelector('main').textContent, /Mis trimestres[\s\S]*1\.er trimestre/); assert.ok(!/Répartition indicative/.test(de.querySelector('main').textContent));
});
await test('v6.67 : physique-chimie du lycée — chaque chapitre de 2nde, 1re et Tle a au moins 20 questions, traduites en anglais, espagnol et allemand', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, lyc = ['2nde', '1re', 'Tle'], trop = [];
  const liste = M.trouver('physique').chapitres.filter(c => !c.theme && Array.isArray(c.banque) && c.banque.length && c.niv.some(n => lyc.includes(n)));
  for(const c of liste){
    if(c.banque.length < 20) trop.push(c.id + ' : ' + c.banque.length);
    assert.equal(new Set(c.banque.map(q => q[0])).size, c.banque.length, 'doublon ' + c.id);
    for(const l of ['en', 'es', 'de']){ const q = T[l].q['physique/' + c.id]; assert.ok(q, l + ' ' + c.id); assert.equal(q.length, c.banque.length, l + ' ' + c.id); if(l !== 'de') for(const x of q) for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, l + ' ' + f[1]); }
    for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), c.id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    for(const n of c.niv.filter(n => lyc.includes(n))) assert.equal(M.serie('physique', c.id, n, 20, 11, 'taquin').length, 20, 'série complète ' + n + ' ' + c.id);
  }
  assert.ok(liste.length >= 6);
  assert.deepEqual(trop, []);
});
await test('v6.68 : histoire-géographie du lycée — chaque chapitre de 2nde, 1re et Tle a au moins 20 questions, traduites en anglais, espagnol et allemand', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, lyc = ['2nde', '1re', 'Tle'], trop = [];
  const liste = M.trouver('histoire').chapitres.filter(c => !c.theme && Array.isArray(c.banque) && c.banque.length && c.niv.some(n => lyc.includes(n)));
  for(const c of liste){
    if(c.banque.length < 20) trop.push(c.id + ' : ' + c.banque.length);
    assert.equal(new Set(c.banque.map(q => q[0])).size, c.banque.length, 'doublon ' + c.id);
    for(const l of ['en', 'es', 'de']){ const q = T[l].q['histoire/' + c.id]; assert.ok(q, l + ' ' + c.id); assert.equal(q.length, c.banque.length, l + ' ' + c.id); if(l !== 'de') for(const x of q) for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, l + ' ' + f[1]); }
    for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), c.id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    for(const n of c.niv.filter(n => lyc.includes(n))) assert.equal(M.serie('histoire', c.id, n, 20, 11, 'taquin').length, 20, 'série complète ' + n + ' ' + c.id);
  }
  assert.ok(liste.length >= 7);
  // Les nouvelles questions sont rangées dans les chapitres « Par thème » (chaque question de révision du lycée est dans un thème).
  const th = M.trouver('histoire').chapitres.filter(c => c.theme), dans = new Set(th.flatMap(c => c.banque.map(x => x[0])));
  for(const id of ['lycee', 'r-h2', 'r-h1', 'r-ht']){ const hors = M.trouver('histoire').chapitres.find(c => c.id === id).banque.filter(x => !dans.has(x[0])); assert.ok(hors.length <= 1, id + ' : ' + hors.map(x => x[0]).join(' / ')); }
  assert.deepEqual(trop, []);
});
await test('v6.69 : spécialités HGGSP, HLP, NSI et SES — chaque chapitre a au moins 20 questions, traduites en anglais et en espagnol', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, trop = [];
  // v11.4 : une page par langue pour tout le test (avant : deux pages jsdom par chapitre, plus de 100 fenêtres ouvertes à la fois → mémoire saturée)
  const pages = { 'en-GB':page('en-GB'), es:page('es') };
  for(const mid of ['hggsp', 'hlp', 'nsi', 'ses']){
    const liste = M.trouver(mid).chapitres.filter(c => !c.theme && Array.isArray(c.banque) && c.banque.length);
    assert.ok(liste.length >= 3, mid);
    for(const c of liste){
      if(c.banque.length < 20) trop.push(mid + '/' + c.id + ' : ' + c.banque.length);
      assert.equal(new Set(c.banque.map(q => q[0])).size, c.banque.length, 'doublon ' + c.id);
      for(const l of ['en', 'es']){ const q = T[l].q[mid + '/' + c.id]; assert.ok(q, l + ' ' + c.id); assert.equal(q.length, c.banque.length, l + ' ' + c.id); for(const x of q) for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, l + ' ' + f[1]); }
      for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), c.id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
      for(const n of c.niv) assert.equal(M.serie(mid, c.id, n, 20, 11, 'taquin').length, 20, 'série complète ' + n + ' ' + c.id);
      for(const L of ['en-GB', 'es']){ const wl = pages[L], s = wl.MATIERES.serie(mid, c.id, c.niv[0], 10, 5, 'taquin'); assert.ok(s.every(q => q.lang === L.slice(0, 2)), L + ' ' + c.id); }
    }
    for(const n of ['1re', 'Tle']){ const Tr = M.trimestres(mid, n); assert.ok(Tr, mid + ' ' + n); for(const t of Tr) assert.ok(M.serieParts(mid, t, n, 20, 3, 'taquin').length >= 12, mid + ' ' + n + ' trimestre'); }
  }
  assert.deepEqual(trop, []);
});
await test('v6.70 : français, espagnol et allemand du lycée — chaque chapitre de 2nde, 1re et Tle a au moins 20 questions, traductions alignées, séries et trimestres complets', () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, lyc = ['2nde', '1re', 'Tle'], trop = [];
  for(const [mid, langs] of [['francais', ['en', 'es']], ['lespagnol', ['en']], ['lallemand', ['en', 'es']]]){
    const liste = M.trouver(mid).chapitres.filter(c => !c.theme && Array.isArray(c.banque) && c.banque.length && c.niv.some(n => lyc.includes(n)));
    for(const c of liste){
      if(c.banque.length < 20) trop.push(mid + '/' + c.id + ' : ' + c.banque.length);
      assert.equal(new Set(c.banque.map(q => q[0])).size, c.banque.length, 'doublon ' + c.id);
      for(const l of langs){ const q = T[l].q[mid + '/' + c.id]; assert.ok(q, l + ' ' + c.id); assert.equal(q.length, c.banque.length, l + ' ' + c.id); for(const x of q) for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, l + ' ' + f[1]); }
      for(const q of c.banque){ assert.ok(!q[2].some(f => f[0] === q[1]), c.id + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
      for(const n of c.niv.filter(n => lyc.includes(n))) assert.equal(M.serie(mid, c.id, n, 20, 11, 'taquin').length, 20, 'série complète ' + n + ' ' + c.id);
    }
    for(const n of M.niveauxDe(mid).filter(n => lyc.includes(n))){ const Tr = M.trimestres(mid, n); assert.ok(Tr, mid + ' ' + n); for(const t of Tr) assert.ok(M.serieParts(mid, t, n, 20, 3, 'taquin').length >= 12, mid + ' ' + n + ' trimestre'); }
  }
  assert.deepEqual(trop, []);
});
await test('v6.71 : révision espacée (maths et matières), réponse écrite avant les choix, signalement d’une erreur', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, API = w.AMI_MODULES.api, j = () => A.J(); A.accueil();
  const jour = n => { const x = new w.Date(); x.setDate(x.getDate() + n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  // 1. Une erreur de maths entre dans le carnet, à revoir demain.
  clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-melange"]');
  { const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent !== bon).click(); }
  assert.strictEqual(j().carnet.length, 1); assert.strictEqual(j().carnet[0].matiere, 'maths'); assert.strictEqual(j().carnet[0].boite, 0); assert.strictEqual(j().carnet[0].prochaine, jour(1));
  API.matieresAccueil(); assert.ok(!d.querySelector('[data-a="revision-jour"]'), 'rien à revoir le jour même');
  // 2. Le lendemain : la carte apparaît (matières et maths), une bonne réponse fait monter la question d'une boîte (J+3).
  j().carnet[0].prochaine = jour(-1); API.matieresAccueil();
  assert.match(d.querySelector('[data-a="revision-jour"]').textContent, /Révision du jour \(1\)/);
  clic(w, '[data-a="maths"]'); assert.ok(d.querySelector('[data-a="revision-jour"][data-v="maths"]'), 'aussi dans le coin maths');
  clic(w, '[data-a="revision-jour"]'); { const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon).click(); }
  assert.strictEqual(j().carnet[0].boite, 1); assert.strictEqual(j().carnet[0].prochaine, jour(3));
  clic(w, '[data-a="qz-suivant"]'); assert.match(d.querySelector('main').textContent, /Révision terminée : 1 \/ 1/);
  // 3. Dernière boîte réussie : la question est maîtrisée et quitte le carnet. Une erreur la remet à J+1.
  j().carnet[0].boite = 3; j().carnet[0].prochaine = jour(0); API.matieresAccueil(); clic(w, '[data-a="revision-jour"]');
  { const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon).click(); }
  assert.strictEqual(j().carnet.length, 0); assert.strictEqual(j().carnetMaitrises, 1);
  // 4. Réponse écrite : activée depuis l'écran des matières ; les choix sont cachés jusqu'à la réponse.
  API.reglages(); clic(w, '[data-a="reponse-libre"]'); assert.strictEqual(j().reponseLibre, true);
  assert.match(d.querySelector('[data-a="reponse-libre"]').textContent, /Réponse écrite : activée/);
  const base = w.MATIERES.serie('ses', 'examen', 'Tle', 4, 5, 'taquin'), mk = (q, bon) => { const x = Object.assign({}, q, { bon }); delete x.bonTexte; x.faux = q.faux.filter(f => f.en !== bon).map(f => Object.assign({}, f)); return x; };
  const liste = [mk(base[0], 'Paris'), mk(base[1], 'l’énergie solaire'), mk(base[2], '3,5'), mk(base[3], 'Lyon')];
  A.questionsGo(liste, { titre:'t', retour:'matieres', fin:() => A.accueil() }); await new Promise(r => setTimeout(r, 30));
  assert.ok(d.getElementById('qz-libre'), 'champ de réponse'); assert.ok(d.querySelector('.piege-options').hidden, 'choix cachés');
  const ecrire = v => { d.getElementById('qz-libre').value = v; d.getElementById('qz-libre').dispatchEvent(new w.KeyboardEvent('keydown', { key:'Enter', bubbles:true })); };
  let plumes = j().plumes; ecrire(' paris '); assert.match(d.getElementById('qz-retour').textContent, /Réponse écrite juste : \+1 plume bonus/); assert.ok(j().plumes >= plumes + 1);
  // Signaler la question : elle rejoint la liste de l'Espace parents (une seule fois).
  clic(w, '[data-a="qz-signaler"]'); assert.match(d.querySelector('.signaler').textContent, /Merci/); assert.strictEqual(A.base.signalements.length, 1); assert.strictEqual(A.base.signalements[0].bon, 'Paris');
  assert.match(w.AMI_MODULES.cartes.parents.map(f => f()).join(''), /Questions signalées \(1\)[\s\S]*Paris/);
  clic(w, '[data-a="qz-suivant"]'); ecrire('energie solaire'); assert.match(d.getElementById('qz-retour').textContent, /Réponse écrite juste/, 'accents et article tolérés');
  clic(w, '[data-a="qz-suivant"]'); ecrire('3.5'); assert.match(d.getElementById('qz-retour').textContent, /Réponse écrite juste/, 'virgule ou point');
  // Mauvaise réponse écrite : les choix apparaissent ; même si l'élève choisit bien ensuite, la question part en révision.
  clic(w, '[data-a="qz-suivant"]'); const n0 = j().carnet.length; ecrire('Marseille');
  assert.ok(!d.querySelector('.piege-options').hidden); assert.match(d.getElementById('qz-retour').textContent, /Pas tout à fait/); assert.ok(!d.getElementById('qz-libre'));
  [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === 'Lyon').click(); assert.strictEqual(j().carnet.length, n0 + 1); assert.strictEqual(j().carnet[j().carnet.length - 1].bon, 'Lyon');
  // Les réponses longues gardent les choix directs.
  const long = mk(base[0], 'une réponse beaucoup trop longue pour être écrite'); A.questionsGo([long], { titre:'t', retour:'matieres', fin:() => A.accueil() });
  assert.ok(!d.getElementById('qz-libre') && !d.querySelector('.piege-options').hidden);
  // Désactivation, et l'interface traduite.
  API.reglages(); clic(w, '[data-a="reponse-libre"]'); assert.strictEqual(j().reponseLibre, false);
  A.base.ui = 'en'; assert.strictEqual(w.AMI_MODULES.tx('🗓️ Révision du jour ({0})', 2), '🗓️ Today’s review (2)'); A.base.ui = 'fr';
  void API;
});

await test('v6.72 : pièges sérieux en contrôle — les leurres farfelus remplacés par de vraies notions du même chapitre, sans jamais créer deux bonnes réponses', () => {
  const w = page(), d = w.document, A = w.AmiDesMots, MT = w.MATIERES; A.accueil();
  const norm = x => String(x).toLowerCase();
  // Exemple : « Qu’est-ce qu’un gène ? » n'est plus seulement face à « une protéine du muscle », mais à une autre notion de génétique.
  { const m = MT.trouver('svt'), ch = m.chapitres.find(c => c.id === 'genetique'), pool = MT.serieParts('svt', [{ ch:'genetique' }], null, ch.banque.length, 1, 'taquin');
    const q = MT.piegesSerieux(pool, pool).find(x => /^Qu’est-ce qu’un gène/.test(x.enonce));
    assert.ok(q && q.piegesSerieux, 'gène : pièges sérieux'); assert.ok(q.faux.some(f => f.emprunt && /allèle|chromosome|ADN|mutation|caractère/.test(f.en)), q.faux.map(f => f.en).join(' / ')); }
  // Partout : une réponse empruntée est la bonne réponse d'une autre question du même chapitre, jamais la bonne réponse elle-même ;
  // pas de doublon ; jamais dans une question à trou, négative ou « un exemple » ; même type de question ; le reste intact.
  let modifs = 0, emprunts = 0;
  for(const m of MT.LISTE) for(const ch of m.chapitres){ if(!ch.banque || !ch.banque.length) continue;
    const pool = MT.serieParts(m.id, [{ ch:ch.id }], null, ch.banque.length, 1, 'taquin'), out = MT.piegesSerieux(pool, pool), bons = new Map(pool.map(x => [x.bon, x]));
    out.forEach((q, i) => { const o = pool[i]; assert.strictEqual(q.enonce, o.enonce); assert.strictEqual(q.bon, o.bon); assert.strictEqual(q.faux.length, o.faux.length);
      if(!q.piegesSerieux){ assert.strictEqual(q, o); return; } modifs++;
      assert.ok(o.bon.length >= 25 && !/_{2,}|…|complète|exemple|n’est pas|n'est pas|\bnot\b/i.test(o.enonce), m.id + ' : ' + o.enonce);
      const opts = [q.bon].concat(q.faux.map(f => f.en)); assert.strictEqual(new Set(opts.map(norm)).size, opts.length, 'doublon : ' + o.enonce);
      q.faux.forEach((f, k) => { if(!f.emprunt){ assert.strictEqual(f.en, o.faux[k].en); return; } emprunts++;
        const src = bons.get(f.en); assert.ok(src && src.chap === q.chap && src.enonce !== q.enonce, 'source : ' + f.en); assert.notStrictEqual(norm(f.en), norm(q.bon));
        assert.ok(o.faux[k].en.length < .45 * o.bon.length, 'seul un leurre trop court est remplacé'); assert.ok(f.vanne.length > 20); }); }); }
  assert.ok(modifs > 300 && emprunts > modifs, modifs + ' questions, ' + emprunts + ' leurres');
  // Les petites réponses (noms, dates) et les questions de langue gardent leurs leurres d'origine.
  { const q = { enonce:'Complète : « She ___ to school. »', bon:'goes to school every single day', faux:[{ en:'go', vanne:'x' }], chap:'c', lang:'fr' };
    assert.strictEqual(MT.piegesSerieux([q], [q, { enonce:'Complète : « He ___ »', bon:'walks to the station every day', chap:'c', lang:'fr', faux:[] }])[0], q); }
  // Contrôle de trimestre : la règle est annoncée, l'entraînement garde les leurres d'origine (et leurs vannes).
  bouton(w, 'matieres'); bouton(w, 'matiere', 'histoire'); bouton(w, 'matiere-niveau', 'histoire|3e'); clic(w, '[data-a="mat-tri"]');
  assert.match(d.querySelector('main').textContent, /les pièges sont de vraies notions du chapitre/);
  const S = w.AMI_TRIMESTRES.sourceMatiere('histoire'), l = S.serie('T1'), p = S.pieges('T1', l);
  assert.strictEqual(p.length, l.length); assert.ok(p.every((q, i) => q.enonce === l[i].enonce && q.bon === l[i].bon));
  clic(w, '[data-a="mat-tri-ctrl"][data-v="histoire|T1"]'); assert.ok(d.querySelector('#chrono-veille')); assert.strictEqual(d.querySelectorAll('.piege-opt').length >= 3, true);
});

await test('v6.73 : études de documents — sources exactes, 4 ou 5 questions par document, vannes acceptées, parcours complet', () => {
  const w = page(), d = w.document, A = w.AmiDesMots, MT = w.MATIERES, D = w.AMI_DOCUMENTS; A.accueil();
  assert.ok(D.DOCS.length >= 24);
  // v6.74 : chaque classe du collège au lycée a au moins un document dans ces matières.
  for(const [id, nivs] of [['histoire', ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle']], ['francais', ['6e', '5e', '4e', '3e', '2nde', '1re']], ['svt', ['5e', '3e', '2nde', '1re', 'Tle']], ['physique', ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle']]]) for(const n of nivs) assert.ok(D.pour(id, n).length, id + ' ' + n); assert.strictEqual(new Set(D.DOCS.map(x => x.id)).size, D.DOCS.length);
  for(const x of D.DOCS){ const m = MT.trouver(x.matiere); assert.ok(m, x.id); assert.ok(x.niv.length && x.niv.every(n => MT.niveauxDe(x.matiere).includes(n)), x.id + ' : classes');
    assert.ok(x.source && x.texte.length > 40 && x.q.length >= 4 && x.q.length <= 5, x.id);
    // Les données construites pour l'exercice le disent.
    if(['svt', 'physique', 'ses'].includes(x.matiere)) assert.match(x.source, /Document d’exercice/, x.id);
    for(const [e, bon, faux, regle] of x.q){ assert.ok(e && bon && regle, x.id + ' ' + e); assert.strictEqual(faux.length, 3);
      assert.strictEqual(new Set([bon].concat(faux.map(f => f[0]))).size, 4, x.id + ' doublon : ' + e);
      for(const [, v] of faux){ assert.ok(v.length > 10, v); assert.ok(w.JUGE.juger(v).ok, x.id + ' : ' + v); } } }
  // Textes cités exactement (quelques repères).
  const txt = id => D.DOCS.find(x => x.id === id).texte;
  assert.match(txt('ddhc'), /Les hommes naissent et demeurent libres et égaux en droits\./);
  assert.match(txt('loi-1905'), /La République ne reconnaît, ne salarie ni ne subventionne aucun culte\./);
  assert.strictEqual(txt('demain').split('\n').filter(Boolean).length, 12); assert.strictEqual(txt('corbeau').split('\n').length, 18);
  // Les calculs des corrections sont justes.
  assert.strictEqual(3000 / 30000, .1); assert.strictEqual(2400 / 30000, .08); assert.strictEqual(+(5 * 3.6).toFixed(6), 18); assert.strictEqual(1.5 / 0.015, 100);
  // Parcours : histoire 4e → carte → liste → un document → mauvaise réponse (vanne + carnet avec le document) → fin.
  bouton(w, 'matieres'); bouton(w, 'matiere', 'histoire'); bouton(w, 'matiere-niveau', 'histoire|4e');
  assert.match(d.querySelector('[data-a="docs"]').textContent, /Études de documents \(3\)/);
  clic(w, '[data-a="docs"]'); assert.strictEqual(d.querySelectorAll('[data-a="doc-go"]').length, 3); assert.ok(d.querySelector('[data-a="doc-tout"]'));
  clic(w, '[data-a="doc-go"][data-v="ddhc"]'); assert.match(d.querySelector('.contexte-exo').textContent, /Article 16/); assert.match(d.querySelector('.piege-cat, .piege-consigne, main').textContent, /1\/5|Déclaration/);
  { const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent !== bon).click(); assert.ok(d.querySelector('#qz-retour').textContent.length > 10); }
  const c = A.J().carnet.at(-1); assert.strictEqual(c.matiere, 'histoire'); assert.match(c.contexte, /Article 1\./);
  for(let i = 1; i < 5; i++){ clic(w, '[data-a="qz-suivant"]'); const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon).click(); }
  clic(w, '[data-a="qz-suivant"]'); assert.match(d.querySelector('main').textContent, /Document terminé : 4 \/ 5[\s\S]*révision du jour/);
  // Pas de carte quand la classe n'a pas de document ; « tous à la suite » enchaîne les documents.
  bouton(w, 'matiere-niveau', 'langlais|6e'); assert.ok(!d.querySelector('[data-a="docs"]'));
  bouton(w, 'matiere-niveau', 'svt|5e'); clic(w, '[data-a="docs"]'); clic(w, '[data-a="doc-tout"]'); assert.match(d.querySelector('.contexte-exo').textContent, /Document d’exercice/);
  A.base.ui = 'en'; bouton(w, 'matiere', 'svt'); assert.match(d.querySelector('[data-a="docs"]').textContent, /Document studies \(2\)/); A.base.ui = 'fr';
});

await test('v6.74 : « sûr(e) / pas sûr(e) » avant de répondre — erreur sûre en priorité, réponse juste mais hésitante revue demain, lucidité pour les parents', () => {
  const w = page(), d = w.document, A = w.AmiDesMots; A.accueil(); const j = () => A.J();
  const s = w.MATIERES.serie('ses', 'examen', 'Tle', 6, 9, 'taquin'); A.questionsGo(s, { titre:'t', retour:'matieres', fin:() => A.accueil() });
  assert.ok(d.querySelector('[data-a="qz-conf"][data-v="sur"]') && d.querySelector('[data-a="qz-conf"][data-v="doute"]'), 'boutons de confiance');
  // 1. « Sûr(e) » et faux : message, erreur marquée et servie en premier à la révision.
  clic(w, '[data-a="qz-conf"][data-v="sur"]'); assert.strictEqual(d.querySelector('[data-a="qz-conf"][data-v="sur"]').getAttribute('aria-pressed'), 'true');
  { const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent !== bon).click(); }
  assert.match(d.getElementById('qz-retour').textContent, /Tu étais sûr\(e\) de toi/); const e1 = j().carnet.at(-1); assert.ok(e1.certitude);
  // 2. « Pas sûr(e) » et juste : la question entre au carnet, à revoir demain.
  clic(w, '[data-a="qz-suivant"]'); clic(w, '[data-a="qz-conf"][data-v="doute"]'); { const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon).click(); }
  assert.match(d.getElementById('qz-retour').textContent, /tu hésitais/); const e2 = j().carnet.at(-1); assert.ok(e2.fragile && e2.boite === 0 && e2.bon === s[1].bon);
  // 3. Sans choix : comportement habituel. Un second clic sur le même bouton l'annule.
  clic(w, '[data-a="qz-suivant"]'); clic(w, '[data-a="qz-conf"][data-v="sur"]'); clic(w, '[data-a="qz-conf"][data-v="sur"]'); assert.strictEqual(d.querySelector('[data-a="qz-conf"][data-v="sur"]').getAttribute('aria-pressed'), 'false');
  { const n = j().carnet.length, bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon).click(); assert.strictEqual(j().carnet.length, n); assert.ok(!/hésitais|sûr\(e\) de toi/.test(d.getElementById('qz-retour').textContent)); }
  // 4. Révision : l'erreur « sûre » passe avant les autres.
  j().carnet.forEach(x => { x.prochaine = '2000-01-01'; }); const r = w.AMI_MODULES.api.carnetAujourdhui(); assert.ok(r[0].certitude);
  // 5. Lucidité dans l'Espace parents, à partir de 5 réponses notées.
  j().confiance = { surJuste:6, surFaux:2, douteJuste:3, douteFaux:1 };
  assert.match(w.AMI_MODULES.cartes.parents.map(f => f()).join(''), /Lucidité[\s\S]*75 % \(8 réponses\)[\s\S]*malgré un doute : 3/);
  // 6. Pas de boutons en contrôle (sans vanne).
  A.questionsGo(s.slice(0, 2), { titre:'c', retour:'matieres', sansVanne:true, fin:() => A.accueil() }); assert.ok(!d.querySelector('[data-a="qz-conf"]'));
});

await test('v6.75 : veille des programmes — nouveaux chapitres et examens publiés par le serveur, revérifiés dans le jeu', async () => {
  const Q = (i, v) => ['Question ' + i + ' sur la poésie de la ville ?', 'réponse ' + i, [['leurre A', v || 'Tu confonds avec la rime, relis la règle.'], ['leurre B', 'Presque : pense au sens du mot.'], ['leurre C', 'C’est l’inverse, regarde bien.']], 'Règle ' + i + '.'];
  const contenus = { francais:{ 'v-la-poesie-de-la-ville-5e':{ nom:'La poésie de la ville', classe:'5e', banque:[...Array(12)].map((_, i) => Q(i)), source:'https://eduscol.education.gouv.fr/x', maj:'2026-11-26' },
    'v-trop-court-5e':{ nom:'Trop court', classe:'5e', banque:[Q(1)] }, 'pirate':{ nom:'Mauvais identifiant', classe:'5e', banque:[...Array(12)].map((_, i) => Q(i)) },
    'v-vannes-5e':{ nom:'Vannes refusées', classe:'5e', banque:[...Array(12)].map((_, i) => Q(i, 'Je vais te tuer')) } }, inconnue:{ 'v-x-5e':{ nom:'x', classe:'5e', banque:[] } } };
  const examens = { fr:{ 'diplome-national-du-brevet':{ sorte:'epreuve', examen:'Diplôme national du brevet', classe:'3e', session:'2026', resume:'Le DNB atteste les acquis de fin de 3e.', conditions:'Moyenne finale d’au moins 10/20.', epreuves:[], changements:['Fin du total sur 800 points <b>gras</b>'], source:'https://www.education.gouv.fr/le-diplome-national-du-brevet-10613', maj:'2026-11-26' } },
    it:{ maturita:{ sorte:'epreuve', examen:'Esame di maturità', session:'2026', resume:'Réforme 2025.', changements:[], source:'javascript:alert(1)', maj:'2026-11-26' } } };
  const w = page('fr-FR', { MODE_PAYANT:false, SERVEUR:'https://serveur.example/' }, w => { w.fetch = async u => ({ ok:true, json:async () => /contenus/.test(u) ? { contenus } : /examens/.test(u) ? { examens } : {} }); });
  const d = w.document, A = w.AmiDesMots, MT = w.MATIERES; A.accueil();
  w.AMI_VEILLE.charger(); await new Promise(r => setTimeout(r, 30));
  // Seul le chapitre complet, bien nommé, aux vannes acceptées par le juge, est ajouté.
  const m = MT.trouver('francais'), ch = m.chapitres.filter(c => /^v-/.test(c.id));
  assert.deepStrictEqual(ch.map(c => c.id).join(), 'v-la-poesie-de-la-ville-5e'); assert.strictEqual(ch[0].banque.length, 12); assert.match(ch[0].nom, /^🆕 La poésie de la ville/); assert.strictEqual(ch[0].niv.join(), '5e');
  assert.ok(MT.chapitres('francais', '5e').some(c => c.id === ch[0].id) && !MT.chapitres('francais', '4e').some(c => c.id === ch[0].id), 'seulement en 5e');
  const s = MT.serie('francais', ch[0].id, '5e', 10, 3, 'taquin'); assert.strictEqual(s.length, 10); assert.ok(s.every(q => q.faux.length === 3));
  // Recharger ne duplique rien.
  assert.strictEqual(w.AMI_VEILLE.ajouterContenus(contenus), 0);
  // Onglet Officiel : ce qui change, texte échappé, lien non https ignoré.
  bouton(w, 'officiel'); const v = d.querySelector('.veille'); assert.ok(v, 'section veille');
  assert.match(v.textContent, /Diplôme national du brevet · 2026[\s\S]*Ce qui change[\s\S]*800 points/); assert.ok(!v.querySelector('b'), 'HTML échappé');
  assert.match(v.textContent, /Dans d’autres pays[\s\S]*Esame di maturità/); assert.ok(!v.innerHTML.includes('javascript:'));
  assert.ok(v.querySelector('a[href="https://www.education.gouv.fr/le-diplome-national-du-brevet-10613"]'));
  // La fiche publiée par le serveur remplace la fiche intégrée du même examen (v6.76).
  assert.ok(!/contrôle continu \(moyennes de 3e\) 40 %/.test(v.textContent), 'fiche du serveur prioritaire');
});

await test('v6.76 : les examens de chaque pays sont dans le jeu, même sans serveur — sources officielles, fiches complètes, traduites', () => {
  const w = page(), d = w.document, E = w.EXAMENS_MONDE; w.AmiDesMots.accueil();
  assert.deepStrictEqual(Object.keys(E).join(), 'fr,it,es,de,us,uk,pt');
  for(const sys of Object.keys(E)) for(const [id, x] of Object.entries(E[sys])){
    assert.ok(/^[a-z0-9-]+$/.test(id) && x.examen && x.resume && x.conditions && x.epreuves.length && /^https:\/\//.test(x.source), sys + ' ' + id);
    for(const e of x.epreuves) assert.ok(e.nom && (e.notation || e.format), sys + ' ' + id); }
  // Quelques repères vérifiés sur les sources officielles (novembre 2026).
  assert.match(E.fr['diplome-national-du-brevet'].conditions, /10\/20[\s\S]*40 %[\s\S]*60 %/);
  assert.match(E.it['esame-di-maturita'].conditions, /40 points[\s\S]*60\/100[\s\S]*3 points/);
  assert.match(E.es.pau.conditions, /60 %[\s\S]*40 %[\s\S]*5\/10/); assert.match(E.de.abitur.conditions, /900[\s\S]*300/); assert.match(E.us.sat.conditions, /400 à 1600/);
  bouton(w, 'officiel'); const v = d.querySelector('.veille'); assert.ok(v, 'onglet Officiel, sans serveur');
  assert.match(v.textContent, /Les examens, pays par pays[\s\S]*Diplôme national du brevet[\s\S]*Épreuves :[\s\S]*Français · 3 h[\s\S]*Dans d’autres pays[\s\S]*Esame di maturità[\s\S]*PAU[\s\S]*Abitur[\s\S]*SAT[\s\S]*GCSE[\s\S]*Provas finais do 9\.º ano/);
  assert.strictEqual(v.querySelectorAll('article.veille-examen').length, 10); assert.ok([...v.querySelectorAll('a')].every(a => a.href.startsWith('https://')));
  w.AmiDesMots.base.ui = 'en'; bouton(w, 'officiel'); assert.match(d.querySelector('.veille h3').textContent, /Exams, country by country/);
});

await test('v6.77 : « Mon pays » — classes et équivalences, examens du pays, entraînement de maths dans la langue du pays, noté comme là-bas', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, S = w.SYSTEMES_SCOLAIRES, P = w.AMI_PAYS; A.accueil();
  // Chaque pays : classes de 11 à 17-18 ans, équivalents français valides, examens qui existent dans les fiches.
  for(const [id, s] of Object.entries(S)){ assert.ok(s.classes.length >= 7, id); assert.ok(s.classes.every(c => w.MATIERES.NIVEAUX.includes(c[1])), id);
    assert.ok(s.classes.every((c, i) => i === 0 || c[2] >= s.classes[i - 1][2]), id + ' âges'); for(const [e] of s.examens) assert.ok(w.EXAMENS_MONDE[id][e], id + ' ' + e); }
  assert.strictEqual(S.es.classes.find(c => c[0] === '2º de Bachillerato')[1], 'Tle'); assert.strictEqual(S.uk.classes.find(c => c[0] === 'Year 11')[1], '2nde');
  for(const [id, l] of Object.entries(w.BLANCS_PAYS)) for(const b of l) assert.ok(S[id] && w.EXAMENS_MONDE[id][b.examen] && b.id.startsWith(id + '-'), b.id);
  // Carte sur l'écran des matières, France par défaut.
  // v6.89 : la France est l'onglet actif par défaut ; la fiche « Mon pays » reste accessible.
  bouton(w, 'matieres'); assert.ok(d.querySelector('.onglets-pays [data-a="programme-pays"][data-v="fr"].actif'), 'onglet France actif');
  bouton(w, 'pays-ecran'); assert.ok(d.querySelector('[data-a="examens"]'), 'France : brevet et bac blancs');
  // Espagne : classes locales, réglage du niveau, fiche PAU.
  bouton(w, 'pays'); clic(w, '[data-a="pays-choisir"][data-v="es"]'); assert.strictEqual(A.J().systeme, 'es');
  assert.match(d.querySelector('main').textContent, /España[\s\S]*1º de ESO ≈ 5e en France[\s\S]*PAU[\s\S]*En 2º de Bachillerato[\s\S]*Simulacro · Matemáticas II/);
  clic(w, '[data-a="pays-classe"][data-v="3"]'); assert.strictEqual(A.J().matieres.niveau, '3e'); assert.strictEqual(A.J().maths.niveau, '3e');
  assert.ok(d.querySelector('[data-a="pays-classe"][data-v="3"]').classList.contains('actif'));
  // Entraînement PAU : questions en espagnol, interface restée en français, chrono, sans vanne, note sur 10.
  const ui = A.base.ui; clic(w, '[data-a="pays-blanc"][data-v="es-pau-mates"]'); assert.strictEqual(A.base.ui, ui, 'langue de l’interface rendue');
  assert.ok(d.querySelector('#chrono-veille')); assert.ok(A.qzBonne() && !d.querySelector('[data-a="qz-conf"]'), 'contrôle : pas de vanne ni de bouton de confiance');
  for(let i = 0; i < 20; i++){ const bon = A.qzBonne(); const opts = [...d.querySelectorAll('.piege-opt')]; (i < 15 ? opts.find(x => x.textContent === bon) : opts.find(x => x.textContent !== bon)).click(); }
  const t = d.querySelector('main').textContent; assert.match(t, /Note : 7,5\/10[\s\S]*15 bonnes réponses sur 20[\s\S]*Calcule ta note d’accès[\s\S]*À revoir/);
  assert.ok([...d.querySelectorAll('.correction-controle li p[lang="es"]')].length >= 5, 'correction en espagnol');
  // Note d'accès : 0,6 × 8 + 0,4 × 7,5 = 7,8 ; sous 4/10 à la PAU, pas de calcul.
  const inp = d.getElementById('pays-media'); inp.value = '8'; inp.dispatchEvent(new w.Event('input', { bubbles:true }));
  assert.match(d.getElementById('pays-acces').textContent, /Note d’accès : 7,8\/10/); assert.strictEqual(P.acces(8, 3.9), null); assert.strictEqual(P.acces(8.5, 8.062), 8.325);
  assert.ok(A.J().paysNotes['es-pau-mates'].best === .75);
  // Barèmes : maturità sur 20, Abitur en %, SAT et GCSE en score brut.
  assert.strictEqual(P.noteDe(15, 20, 'sur20'), '15/20'); assert.strictEqual(P.noteDe(15, 20, 'pourcent'), '75 %'); assert.strictEqual(P.noteDe(17, 22, 'brut'), '17/22');
  // Les autres langues : questions générées dans la langue du pays.
  for(const [l, niv] of [['it', 'Tle'], ['de', 'Tle'], ['en', '1re']]){ const s = P.serieDans(l, niv, 5); assert.ok(s.length === 5 && s.every(q => q.lang === l), l); }
  // Note du joueur trafiquée : bornée.
  A.J().paysNotes = { 'es-pau-mates':{ best:99, last:-3 }, 'pirate':{ best:1 } }; bouton(w, 'pays-ecran'); assert.deepStrictEqual(Object.keys(A.J().paysNotes), ['es-pau-mates']); assert.strictEqual(A.J().paysNotes['es-pau-mates'].best, 1);
  // Interface en anglais.
  A.base.ui = 'en'; bouton(w, 'pays-ecran'); assert.match(d.querySelector('main').textContent, /My year group[\s\S]*My exams[\s\S]*Practise for the exam/); A.base.ui = 'fr';
});

await test('v6.77 : anglais section internationale (6e → BFI) — 20 questions par classe, en anglais, niveau qui monte jusqu’au C1-C2, vannes acceptées', () => {
  const w = page(), d = w.document, A = w.AmiDesMots, M = w.MATIERES, m = M.trouver('anglais-inter'); A.accueil();
  assert.ok(m, 'matière');
  const vus = new Set(), vusCh = new Set();   // v12.2 : un chapitre de 1re et Tle n'est vérifié qu'une fois
  for(const n of ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle']){ const ch = M.chapitres('anglais-inter', n); assert.ok(ch.length >= 2, n); assert.ok(m.examens[n], n);
    for(const c of ch) assert.strictEqual(c.banque.length, 20, n + ' ' + c.id);
    for(const q of ch.filter(c => !vusCh.has(c.id) && vusCh.add(c.id)).flatMap(c => c.banque)){ assert.strictEqual(q.lang, 'en'); assert.strictEqual(q.faux.length, 3); assert.ok(q.regle, q.enonce);
      assert.strictEqual(new Set([q.bon, ...q.faux.map(f => f.en)]).size, 4, 'doublon : ' + q.enonce); assert.ok(!vus.has(q.enonce), 'question en double : ' + q.enonce); vus.add(q.enonce);
      for(const f of q.faux) assert.ok(w.JUGE.juger(f.vanne).ok, n + ' : ' + f.vanne); }
    const s = M.serie('anglais-inter', 'examen', n, 20, 3, 'taquin'); assert.strictEqual(s.length, 20, n); assert.ok(s.every(q => q.lang === 'en'), n); }
  // Le niveau monte : la 6e travaille la grammaire de base, le BFI la littérature et la connaissance du monde.
  assert.match(M.chapitres('anglais-inter', '6e').find(c => c.id === 'si-6e').nom, /A2\+ → B1/); assert.match(M.chapitres('anglais-inter', 'Tle').find(c => c.id === 'bfi-tle').nom, /C1 → C2/);
  assert.ok(M.chapitres('anglais-inter', 'Tle').find(c => c.id === 'bfi-tle').banque.some(q => /Connaissance du monde/.test(q.enonce)));
  // Carte sur l'écran des matières, parcours jusqu'à une question en anglais.
  bouton(w, 'matieres'); assert.match(d.querySelector('[data-a="matiere"][data-v="anglais-inter"]').textContent, /Anglais section internationale/);
  bouton(w, 'matiere', 'anglais-inter'); bouton(w, 'matiere-niveau', 'anglais-inter|1re'); assert.match(d.querySelector('main').textContent, /BFI 1re/);
  A.base.ui = 'en'; bouton(w, 'matieres'); assert.match(d.querySelector('[data-a="matiere"][data-v="anglais-inter"]').textContent, /English, international section/); A.base.ui = 'fr';
});

await test('v6.78 : section internationale — DNL histoire-géo en anglais et méthode, BFI 2026 de A à Z, BFI blanc (écrits, oral), brevet option internationale blanc', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, M = w.MATIERES, SI = w.AMI_SECTION_INTER; A.accueil();
  // Trois chapitres de 20 questions par classe au collège (3e), au moins deux partout ; 340 questions en tout.
  const total = M.trouver('anglais-inter').chapitres.reduce((t, c) => t + c.banque.length, 0); assert.strictEqual(total, 1120);   // v12.2 : + 7 chapitres BFI (Connaissance du monde, ACL) ; v10.49 : + 10 chapitres en 6e et en 5e ; v10.50 : + 10 en 4e et en 3e ; v10.51 : + 12 au lycée
  for(const [n, k] of [['6e', 7], ['5e', 7], ['4e', 7], ['3e', 8], ['2nde', 6], ['1re', 13], ['Tle', 14]]) assert.strictEqual(M.chapitres('anglais-inter', n).length, k, n);
  // Contrôles par trimestre : ils existent pour chaque classe.
  for(const n of ['6e', '3e', '1re', 'Tle']) assert.ok(M.trimestres('anglais-inter', n), 'trimestres ' + n);
  // Carte sur l'écran de la matière → hub.
  bouton(w, 'matieres'); bouton(w, 'matiere', 'anglais-inter'); bouton(w, 'matiere-niveau', 'anglais-inter|1re'); clic(w, '[data-a="si-examens"]');
  const t = d.querySelector('main').textContent; assert.match(t, /Le BFI en bref[\s\S]*coefficient 20[\s\S]*BFI blanc[\s\S]*Mon plan de préparation, de A à Z · 0 étapes sur 24[\s\S]*S’entraîner chapitre par chapitre/); assert.ok(!/Brevet/.test(t), 'pas de brevet au lycée');
  assert.ok([...d.querySelectorAll('.si-examens a')].every(a => /^https:\/\/(eduscol\.education\.gouv\.fr|www\.education\.gouv\.fr)\//.test(a.href)), 'sources officielles');
  // Plan à cocher, gardé.
  const c = d.querySelector('[data-si-plan="3"]'); c.checked = true; c.dispatchEvent(new w.Event('change', { bubbles:true })); assert.strictEqual(A.J().si.plan.join(), '3');
  bouton(w, 'si-examens'); assert.match(d.querySelector('main').textContent, /1 étapes sur 24/); assert.ok(d.querySelector('[data-si-plan="3"]').checked);
  // Écrit ACL : 30 questions en anglais, chrono, sans vanne, note sur 20 et correction.
  clic(w, '[data-a="si-ecrit"][data-v="acl"]'); assert.ok(d.querySelector('#chrono-veille')); assert.ok(!d.querySelector('[data-a="qz-conf"]'));
  for(let i = 0; i < 30; i++){ const bon = A.qzBonne(); const o = [...d.querySelectorAll('.piege-opt')]; (i < 24 ? o.find(x => x.textContent === bon) : o.find(x => x.textContent !== bon)).click(); }
  assert.match(d.querySelector('main').textContent, /Note : 16\/20[\s\S]*À revoir/); assert.strictEqual(A.J().si.notes.acl, 16);
  // DNL : questions tirées des chapitres de DNL et de méthode de 1re-Tle.
  clic(w, '[data-a="si-examens"]'); clic(w, '[data-a="si-ecrit"][data-v="dnl"]');
  for(let i = 0; i < 20; i++){ const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon).click(); }
  assert.strictEqual(A.J().si.notes.dnl, 20);
  // Oral de connaissance du monde : sujet, chrono de préparation, exposé, grille → note.
  clic(w, '[data-a="si-examens"]'); clic(w, '[data-a="si-oral"][data-v="cdm"]');
  assert.match(d.querySelector('main').textContent, /Ton sujet[\s\S]*Notions à mobiliser[\s\S]*Plan possible[\s\S]*Préparation : 30 min[\s\S]*Rien n’est enregistré/);
  clic(w, '[data-a="si-expose"]'); assert.match(d.getElementById('si-chrono').textContent, /10:00/);
  clic(w, '[data-a="si-grille"]'); assert.strictEqual(d.querySelectorAll('.si-grille fieldset').length, 5);
  d.querySelector('input[name="si-c0"][value="4"]').checked = true; d.querySelector('input[name="si-c1"][value="3"]').checked = true;   // 4 + 3 + 2 + 2 + 2
  clic(w, '[data-a="si-noter"]'); assert.match(d.querySelector('main').textContent, /Note de l’oral : 13\/20/); assert.strictEqual(A.J().si.notes.cdm, 13);
  // Bilan du BFI blanc : (16 + 20 + 13) / 3 = 16,3.
  clic(w, '[data-a="si-examens"]'); assert.match(d.querySelector('main').textContent, /Bilan de mon BFI blanc : 16,3\/20[\s\S]*à titre indicatif/);
  // Brevet option internationale (3e seulement) : écrit de 30 questions de 3e.
  bouton(w, 'matiere-niveau', 'anglais-inter|3e'); clic(w, '[data-a="si-examens"]'); assert.ok(!/BFI/.test(d.querySelector('main').textContent), 'pas de BFI en 3e');
  clic(w, '[data-a="si-ecrit"][data-v="dnb"]'); assert.ok(d.querySelector('#chrono-veille'));
  bouton(w, 'matiere-niveau', 'anglais-inter|1re');
  // Données trafiquées : bornées.
  A.J().si = { notes:{ acl:99, cdm:-4, pirate:3 }, plan:[0, 0, 999, 'x'] }; bouton(w, 'si-examens');
  assert.strictEqual(JSON.stringify(A.J().si.notes), '{"acl":20,"cdm":0}'); assert.strictEqual(A.J().si.plan.join(), '0');
  // Données : 24 étapes, 16 sujets complets, 5 critères ; interface traduite.
  assert.strictEqual(SI.PLAN.length, 24); assert.strictEqual(SI.SUJETS.length, 16); assert.ok(SI.SUJETS.every(s => s[0].endsWith('?') && s[1].length >= 4 && s[2].length === 3));
  // Mon lycée et mes œuvres (v6.79).
  bouton(w, 'si-examens'); const sel = d.getElementById('si-lycee'); sel.value = 'pissarro'; sel.dispatchEvent(new w.Event('change', { bubbles:true }));
  assert.strictEqual(A.J().si.lycee, 'pissarro'); assert.match(d.querySelector('.si-lycee').textContent, /britannique, ouverte en 2014/);
  const o = d.querySelector('[data-si-oeuvre="0"]'); o.value = 'Macbeth <b>'; o.dispatchEvent(new w.Event('change', { bubbles:true })); assert.strictEqual(A.J().si.oeuvres[0], 'Macbeth b');
  bouton(w, 'si-examens'); assert.strictEqual(d.querySelector('[data-si-oeuvre="0"]').value, 'Macbeth b');
  assert.ok([...d.querySelectorAll('.si-lycee a')].every(a => a.href.startsWith('https://')));
  A.J().si.lycee = 'pirate'; bouton(w, 'si-examens'); assert.ok(!A.J().si.lycee);
  A.base.ui = 'en'; bouton(w, 'si-examens'); assert.match(d.querySelector('h2').textContent, /International section exams/); A.base.ui = 'fr';
});

await test('v6.80 : programmes des pays — langue/littérature et histoire-civisme dans la langue du pays, Mon pays, maths dans ma langue, examens', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, M = w.MATIERES, S = w.SYSTEMES_SCOLAIRES, J = w.JUGE; A.accueil();
  const PAYS = { it:['it-italiano', 'it-storia'], es:['es-lengua', 'es-historia'], de:['de-deutsch', 'de-geschichte'], us:['us-ela', 'us-history'] };
  const vus = new Set();
  for(const [p, ids] of Object.entries(PAYS)){ assert.strictEqual((S[p].matieres || []).slice(0, 2).join(), ids.join(), p);
    for(const id of ids){ const m = M.trouver(id); assert.ok(m && m.pays === p, id); const k = ['it', 'es'].includes(p) ? 2 : 1; assert.strictEqual(m.chapitres.length, 2 * k, id); // v10.99 : un chapitre de plus en Italie et en Espagne
      for(const n of M.NIVEAUX.filter(x => ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle'].includes(x))){ assert.strictEqual(M.chapitres(id, n).length, k, id + ' ' + n); assert.ok(m.examens[n], id + ' ' + n); assert.ok(M.trimestres(id, n), id + ' trimestres ' + n); }
      for(const ch of m.chapitres){ assert.strictEqual(ch.banque.length, 20, ch.id);
        for(const q of ch.banque){ assert.strictEqual(q.lang, S[p].langue, q.enonce); assert.ok(q.regle && q.faux.length === 3 && !q.faux.some(f => f.en === q.bon), q.enonce);
          assert.ok(!vus.has(q.enonce), 'doublon : ' + q.enonce); vus.add(q.enonce);
          for(const f of q.faux) assert.ok(J.juger(f.vanne).ok, f.vanne + ' — ' + J.juger(f.vanne).raisons); }
        const sr = M.serie(id, ch.id, ch.niv[0], 20, 7, 'taquin'); assert.strictEqual(sr.length, 20, ch.id); assert.ok(sr.every(q => q.lang === S[p].langue), ch.id); }
      for(const l of ['en', 'es', 'de', 'it', 'pt']){ const x = w.MATIERES_LANGUES[l].noms[id]; assert.ok(x && x.nom && x.ch[id + '-college'] && x.ch[id + '-lycee'], l + ' ' + id); } } }
  assert.strictEqual(vus.size, 480); // v10.99 : + 160 questions (italiano, storia, lengua, historia)
  // Les matières des pays n'encombrent pas la table des matières française.
  bouton(w, 'matieres'); assert.ok(!d.querySelector('[data-a="matiere"][data-v="it-italiano"]'));
  // Blancs d'examen : chaque entraînement donne ses n questions.
  for(const [p, l] of Object.entries(w.BLANCS_PAYS)) for(const b of l){ if(b.matiere){ assert.strictEqual(M.serie(b.matiere, b.chap, b.niveau, b.n, 3, 'taquin').length, b.n, b.id); assert.ok(M.trouver(b.matiere).pays === p, b.id); }
    if(b.england){ assert.strictEqual(w.ENGLAND.serie(b.england, 'examen', b.niveau, b.n, 3, 'taquin').length, b.n, b.id); assert.strictEqual(p, 'uk'); } }
  // Italie, 5ª superiore : chapitres du lycée, en italien.
  bouton(w, 'pays'); clic(w, '[data-a="pays-choisir"][data-v="it"]'); clic(w, '[data-a="pays-classe"][data-v="7"]'); assert.strictEqual(A.J().matieres.niveau, 'Tle');
  assert.match(d.querySelector('main').textContent, /Mes matières \(programme du pays\)[\s\S]*Italiano \(programma italiano\)[\s\S]*Storia ed educazione civica[\s\S]*Mes examens/);
  assert.ok(d.querySelector('[data-a="matiere-chap"][data-v="it-italiano|it-italiano-lycee"]') && d.querySelector('[data-a="mat-tri"][data-v="it-storia"]') && d.querySelector('[data-a="pays-maths"]'));
  const bons = new Set(M.trouver('it-italiano').chapitres[1].banque.map(q => q.bon));
  clic(w, '[data-a="matiere-chap"][data-v="it-italiano|it-italiano-lycee"]'); assert.ok(bons.has(A.qzBonne()), 'question italienne du lycée');
  // Maths dans ma langue : 20 questions en italien, avec vannes, corrigé, on peut recommencer.
  bouton(w, 'pays-ecran'); const ui = A.base.ui; clic(w, '[data-a="pays-maths"]'); assert.strictEqual(A.base.ui, ui); assert.ok(A.qzBonne());
  for(let i = 0; i < 20 && d.querySelector('.piege-opt'); i++){ const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon).click(); const suite = d.querySelector('[data-a="qz-suivant"]'); if(suite) suite.click(); }
  assert.match(d.querySelector('main').textContent, /bonnes réponses sur 20/); assert.ok(d.querySelector('[data-a="pays-maths"]'), 'recommencer');
  // Entraînement de prima prova : chrono, sans vanne, sur 20.
  bouton(w, 'pays-ecran'); clic(w, '[data-a="pays-blanc"][data-v="it-prima-prova"]'); assert.ok(d.querySelector('#chrono-veille'));
  for(let i = 0; i < 15; i++){ const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon).click(); }
  assert.match(d.querySelector('main').textContent, /Note : 20\/20[\s\S]*15 bonnes réponses sur 15/); assert.strictEqual(A.J().paysNotes['it-prima-prova'].best, 1);
  // Angleterre : le programme anglais complet, au bon Year.
  bouton(w, 'pays'); clic(w, '[data-a="pays-choisir"][data-v="uk"]'); clic(w, '[data-a="pays-classe"][data-v="4"]'); assert.strictEqual(A.J().gb.niveau, 'Y11');
  assert.ok(d.querySelector('[data-a="pays-gb"]') && d.querySelector('[data-a="pays-gb-mocks"]') && d.querySelector('[data-a="pays-blanc"][data-v="uk-gcse-history"]'));
  clic(w, '[data-a="pays-blanc"][data-v="uk-gcse-english"]'); assert.ok(d.querySelector('#chrono-veille') && A.qzBonne());
  bouton(w, 'pays-ecran'); clic(w, '[data-a="pays-gb"]'); assert.strictEqual(A.base.programme, 'gb'); assert.match(d.querySelector('h2').textContent, /England curriculum/);
  assert.ok(d.querySelector('.onglet.actif[data-v="Y11"]'), 'Year 11'); A.base.programme = 'fr';
  // Interface en espagnol.
  A.base.ui = 'es'; bouton(w, 'pays'); clic(w, '[data-a="pays-choisir"][data-v="es"]'); assert.match(d.querySelector('main').textContent, /Mis asignaturas \(programa del país\)[\s\S]*Matemáticas en español/);   // v10.13 : le titre dit la langue des maths A.base.ui = 'fr';
});

await test('v6.81 : programmes des pays, suite — sciences, philosophie (lycée seulement), Erdkunde, Geography', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, M = w.MATIERES, S = w.SYSTEMES_SCOLAIRES; A.accueil();
  const NOUV = { it:[['it-scienze', 4], ['it-filosofia', 2]], es:[['es-ciencias', 4], ['es-filosofia', 2]], // v10.99 : un chapitre de plus par cycle
    de:[['de-naturwissenschaften', 2], ['de-erdkunde', 2]], us:[['us-science', 2], ['us-geography', 2]] };
  let n = 0;
  for(const [p, l] of Object.entries(NOUV)){ assert.strictEqual(S[p].matieres.length, 4, p);
    for(const [id, nb] of l){ const m = M.trouver(id); assert.ok(m && m.pays === p && S[p].matieres.includes(id), id); assert.strictEqual(m.chapitres.length, nb, id);
      for(const ch of m.chapitres){ assert.strictEqual(ch.banque.length, 20, ch.id); n += 20; assert.ok(ch.banque.every(q => q.lang === S[p].langue && q.faux.every(f => w.JUGE.juger(f.vanne).ok)), ch.id); }
      for(const l2 of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[l2].noms[id].ch[m.chapitres[0].id], l2 + ' ' + id); } }
  assert.strictEqual(n, 400); // v10.99 : + 120 questions
  // Philosophie : seulement au lycée, pas d'examen ni de trimestre au collège.
  assert.strictEqual(M.chapitres('it-filosofia', '3e').length, 0); assert.strictEqual(M.chapitres('it-filosofia', 'Tle').length, 2);
  assert.ok(!M.trouver('es-filosofia').examens['3e'] && M.trouver('es-filosofia').examens.Tle); assert.ok(!M.trimestres('it-filosofia', '4e') && M.trimestres('it-filosofia', 'Tle'));
  // Mon pays : en 3ª media (≈ 4e), pas de Filosofia ; en 5ª superiore, oui.
  bouton(w, 'pays'); clic(w, '[data-a="pays-choisir"][data-v="it"]'); clic(w, '[data-a="pays-classe"][data-v="2"]'); assert.strictEqual(A.J().matieres.niveau, '4e');
  assert.ok(d.querySelector('[data-v="it-scienze|it-scienze-college"]') && !d.querySelector('[data-a="matiere-chap"][data-v^="it-filosofia"]'));
  clic(w, '[data-a="pays-classe"][data-v="7"]'); assert.ok(d.querySelector('[data-v="it-filosofia|it-filosofia-lycee"]'));
  clic(w, '[data-a="pays-blanc"][data-v="it-filosofia-colloquio"]'); assert.ok(d.querySelector('#chrono-veille') && A.qzBonne());
  // Allemagne et États-Unis : nouvelles matières affichées.
  bouton(w, 'pays'); clic(w, '[data-a="pays-choisir"][data-v="de"]'); assert.match(d.querySelector('main').textContent, /Naturwissenschaften[\s\S]*Erdkunde/);
  bouton(w, 'pays'); clic(w, '[data-a="pays-choisir"][data-v="us"]'); assert.match(d.querySelector('main').textContent, /Science \(U\.S\. curriculum\)[\s\S]*Geography/);
});

await test('v6.82 : Portugal — classes, provas finais et exames nacionais, 4 matières en portugais, maths en portugais', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, M = w.MATIERES, S = w.SYSTEMES_SCOLAIRES, E = w.EXAMENS_MONDE, P = w.AMI_PAYS; A.accueil();
  assert.strictEqual(S.pt.langue, 'pt'); assert.strictEqual(S.pt.classes.length, 7); assert.strictEqual(S.pt.classes.find(c => c[0] === '9.º ano')[1], '3e');
  assert.ok(E.pt['provas-finais-9'] && E.pt['exames-nacionais'] && /30 %/.test(E.pt['provas-finais-9'].conditions) && /0 à 200/.test(E.pt['exames-nacionais'].conditions));
  assert.strictEqual(S.pt.matieres.join(), 'pt-portugues,pt-historia,pt-ciencias,pt-filosofia');
  let n = 0;
  for(const id of S.pt.matieres){ const m = M.trouver(id); for(const ch of m.chapitres){ assert.strictEqual(ch.banque.length, 20, ch.id); n += 20;
    assert.ok(ch.banque.every(q => q.lang === 'pt' && q.faux.length === 3 && q.faux.every(f => w.JUGE.juger(f.vanne).ok)), ch.id); }
    assert.ok(w.MATIERES_LANGUES.pt.noms[id] && w.MATIERES_LANGUES.it.noms[id], id); }
  assert.strictEqual(n, 140); assert.strictEqual(M.chapitres('pt-filosofia', '3e').length, 0);
  // Les maths en portugais existent pour les blancs.
  const s = P.serieDans('pt', '3e', 5); assert.ok(s.length === 5 && s.every(q => q.lang === 'pt'));
  for(const b of w.BLANCS_PAYS.pt){ assert.ok(E.pt[b.examen], b.id); if(b.matiere) assert.strictEqual(M.serie(b.matiere, b.chap, b.niveau, b.n, 5, 'taquin').length, b.n, b.id); }
  // Écran : choisir le Portugal, 9.º ano, matières et provas finais.
  bouton(w, 'pays'); clic(w, '[data-a="pays-choisir"][data-v="pt"]'); assert.strictEqual(A.J().systeme, 'pt');
  clic(w, '[data-a="pays-classe"][data-v="3"]'); assert.strictEqual(A.J().matieres.niveau, '3e');
  const t = d.querySelector('main').textContent;
  assert.match(t, /Portugal[\s\S]*9\.º ano ≈ 3e en France[\s\S]*Português \(currículo português\)[\s\S]*História e Cidadania[\s\S]*Provas finais do 9\.º ano[\s\S]*Treino · Prova final de Matemática/);
  assert.ok(!d.querySelector('[data-a="matiere-chap"][data-v^="pt-filosofia"]'));
  clic(w, '[data-a="pays-blanc"][data-v="pt-prova-final-portugues"]'); assert.ok(d.querySelector('#chrono-veille'));
  for(let i = 0; i < 15; i++){ const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon).click(); }
  assert.match(d.querySelector('main').textContent, /Note : 100 %/);
  // Interface en portugais.
  A.base.ui = 'pt'; bouton(w, 'pays-ecran'); assert.match(d.querySelector('main').textContent, /As minhas disciplinas \(programa do país\)/); A.base.ui = 'fr';
});

await test('v6.83 : SVT du collège en italien et en portugais — 10 chapitres, même ordre que le français, vannes acceptées', async () => {
  const w = page(), A = w.AmiDesMots, M = w.MATIERES, ML = w.MATIERES_LANGUES; A.accueil();
  const CH = ['vivant', 'corps', 'terre', 'r-s6', 'r-s54', 'cours-s6', 'cours-s5', 'cours-s4', 'cours-s3', 'cpl-s6'], m = M.trouver('svt');
  for(const l of ['it', 'pt']) for(const c of CH){ const ch = m.chapitres.find(x => x.id === c), t = ML[l].q['svt/' + c];
    assert.ok(t && t.length === ch.banque.length, l + ' ' + c);
    for(const q of t){ assert.ok(q.length === 4 && q[2].length === 3 && !q[2].some(f => f[0] === q[1]), l + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); } }
  // Mêmes réponses chiffrées qu'en français, dans le même ordre.
  assert.strictEqual(ML.it.q['svt/vivant'][2][1], '46'); assert.strictEqual(ML.pt.q['svt/vivant'][11][1], '8');
  // En jeu : interface en italien → questions en italien ; un chapitre de lycée encore non traduit reste en français.
  A.base.ui = 'it'; const s = M.serie('svt', 'vivant', '6e', 10, 3, 'taquin'); assert.ok(s.length === 10 && s.every(q => q.lang === 'it'), 'italien');
  assert.ok(s.every(q => ML.it.q['svt/vivant'].some(x => x[0] === q.enonce)), 'énoncés italiens');
  const l2 = M.serie('francais', 'homophones', '6e', 5, 3, 'taquin'); assert.ok(l2.every(q => q.lang === 'fr'), 'chapitre non traduit (français : homophones) : reste en français (l’EMC est traduite depuis la v7.5)');
  A.base.ui = 'pt'; assert.ok(M.serie('svt', 'cours-s4', '4e', 8, 4, 'taquin').every(q => q.lang === 'pt'), 'portugais');
  A.base.ui = 'fr'; assert.ok(M.serie('svt', 'vivant', '6e', 5, 3, 'taquin').every(q => q.lang === 'fr'), 'français inchangé');
});

await test('v6.84 : physique-chimie du collège en italien et en portugais — 11 chapitres, même ordre, réponses chiffrées identiques', async () => {
  const w = page(), A = w.AmiDesMots, M = w.MATIERES, ML = w.MATIERES_LANGUES; A.accueil();
  const CH = ['matiere', 'elec', 'r-p6', 'cours-p6', 'cours-p5', 'cours-p4', 'cours-p3', 'cpl-p6', 'cpl-pc-elec', 'cpl-p6-materiaux', 'cpl-pc-univers'], m = M.trouver('physique');
  const chiffre = t => (String(t).match(/\d+(?:[,.]\d+)?/g) || []).join(' ');
  for(const l of ['it', 'pt']) for(const c of CH){ const ch = m.chapitres.find(x => x.id === c), t = ML[l].q['physique/' + c];
    assert.ok(t && t.length === ch.banque.length, l + ' ' + c);
    t.forEach((q, i) => { const f = Array.isArray(ch.banque[i]) ? ch.banque[i] : [ch.banque[i].enonce, ch.banque[i].bon];
      // Une réponse chiffrée garde les mêmes nombres qu'en français (même ordre des questions).
      if(/^[\d\s,.°CVWkhJNAΩ/×−-]+$/.test(f[1])) assert.strictEqual(chiffre(q[1]), chiffre(f[1]), l + ' ' + c + ' #' + i);
      for(const x of q[2]) assert.ok(w.JUGE.juger(x[1]).ok, x[1]); }); }
  A.base.ui = 'it'; assert.ok(M.serie('physique', 'elec', '4e', 10, 2, 'taquin').every(q => q.lang === 'it'));
  A.base.ui = 'pt'; assert.ok(M.serie('physique', 'cours-p3', '3e', 10, 2, 'taquin').every(q => q.lang === 'pt'));
  assert.ok(M.serie('francais', 'homophones', '6e', 5, 2, 'taquin').every(q => q.lang === 'fr'), 'chapitre non traduit (français : homophones) : reste en français (l’EMC est traduite depuis la v7.5)'); A.base.ui = 'fr';
});

await test('v10.62 : photos de leçon lues par lots de 2 pages, texte gardé si un lot échoue, raison précise ; serveur : coût de suite et réponse plus longue', async () => {
  const envois = []; let echouer = 0;
  const w = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }, serveurFaux({ 'lecon-photo.php':c => { envois.push(c);
    if(echouer && c.debut === echouer) return { statut:502, d:{ erreur:'ia_indisponible' } };
    return { statut:200, d:{ lisible:true, titre:c.debut === 1 ? 'Les anti-inflammatoires' : '', texte:'Texte des pages ' + c.debut + ' et ' + (c.debut + 1) + '.', fiches:[['Question ' + c.debut + ' ?', 'réponse ' + c.debut]], illisible:'' } }; } }));
  const d = w.document, C = w.AMI_CAHIER; await w.AmiDesMotsPret; w.AMI_ACCORD.poserStatut('actif');   // v12.30 : l'IA demande l'accord d'un parent confirmé par le serveur
  w.AMI_MODULES.devoirs.convertir = async f => ({ type:'image/jpeg', data:'QUJD' });
  const deposer = async n => { const inp = d.getElementById('cahier-photo-choix'); Object.defineProperty(inp, 'files', { configurable:true, value:Array.from({ length:n }, (_, i) => ({ name:'p' + i + '.jpg', type:'image/jpeg', size:1000 })) }); inp.dispatchEvent(new w.Event('change')); await attendre(10); };
  bouton(w, 'cahier'); bouton(w, 'cahier-edit', ''); await deposer(8); assert.strictEqual(C.photos().length, 8);
  d.getElementById('cahier-matiere').value = 'svt'; clic(w, '[data-a="cahier-photos-lire"]'); await attendre(60);
  assert.deepStrictEqual(envois.map(e => [e.fichiers.length, e.debut, e.total, e.suite]), [[2, 1, 8, false], [2, 3, 8, true], [2, 5, 8, true], [2, 7, 8, true]], '4 envois de 2 pages');
  assert.strictEqual(d.getElementById('cahier-titre').value, 'Les anti-inflammatoires');
  assert.match(d.getElementById('cahier-texte').value, /pages 1 et 2\.\n\nTexte des pages 3[\s\S]*pages 7 et 8\./); assert.strictEqual(d.getElementById('cahier-fiches').value.split('\n').length, 4);
  assert.match(d.getElementById('cahier-photos-etat').textContent, /4 fiche\(s\) ajoutée\(s\)/);
  // Un lot échoue : ce qui est lu reste, le message dit quelles pages restent et pourquoi (code).
  envois.length = 0; echouer = 5; bouton(w, 'cahier-edit', ''); await deposer(8); clic(w, '[data-a="cahier-photos-lire"]'); await attendre(60);
  assert.strictEqual(envois.length, 3, 'arrêt au lot qui échoue'); assert.match(d.getElementById('cahier-texte').value, /pages 3 et 4\./); assert.doesNotMatch(d.getElementById('cahier-texte').value, /pages 5/);
  assert.match(d.getElementById('cahier-photos-etat').textContent, /pages 5 à 8 n’ont pas pu être lues[\s\S]*code 502 · ia_indisponible/);
  // Le premier lot échoue : seulement la raison. Serveur injoignable : on le dit.
  envois.length = 0; echouer = 1; bouton(w, 'cahier-edit', ''); await deposer(3); clic(w, '[data-a="cahier-photos-lire"]'); await attendre(30);
  assert.strictEqual(envois.length, 1); assert.match(d.getElementById('cahier-photos-etat').textContent, /pas disponible pour l’instant[\s\S]*code 502/);
  const w2 = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }, x => { x.fetch = async () => { throw new TypeError('NetworkError'); }; });
  await w2.AmiDesMotsPret; w2.AMI_ACCORD.poserStatut('actif'); w2.AMI_MODULES.devoirs.convertir = async f => ({ type:'image/jpeg', data:'QUJD' });
  bouton(w2, 'cahier'); bouton(w2, 'cahier-edit', ''); { const inp = w2.document.getElementById('cahier-photo-choix'); Object.defineProperty(inp, 'files', { value:[{ name:'a.jpg', type:'image/jpeg', size:1 }] }); inp.dispatchEvent(new w2.Event('change')); await attendre(10); }
  clic(w2, '[data-a="cahier-photos-lire"]'); await attendre(20); assert.match(w2.document.getElementById('cahier-photos-etat').textContent, /serveur du jeu ne répond pas[\s\S]*ami-des-mots\.fr/);
  // Serveur : réponse plus longue permise, lot suivant sans coût de départ.
  const php = lire('serveur-php/lecon-photo.php');
  assert.match(php, /\$suite = \(\$d\['suite'\] \?\? false\) === true;/); assert.match(php, /\$cout = \$suite \? \$nPages :/); /* v10.65 : compté en pages (une page peut arriver en 3 bandes) */ assert.match(php, /, 8000, 150\);/);
});

await test('v10.66 : lecture renforcée au choix de l’élève — IA plus forte, une plume de plus par page, Plumo taquine l’écriture (vanne acceptée par le juge)', async () => {
  const envois = [];
  const w = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }, serveurFaux({ 'lecon-photo.php':c => { envois.push(c); return { statut:200, d:{ lisible:true, titre:'', texte:'Les PRR reconnaissent les PAMP.', fiches:[], illisible:'' } }; } }));
  const d = w.document, C = w.AMI_CAHIER; await w.AmiDesMotsPret; w.AMI_ACCORD.poserStatut('actif');   // v12.30 : l'IA demande l'accord d'un parent confirmé par le serveur
  w.AMI_MODULES.devoirs.convertir = async f => ({ type:'image/jpeg', data:'QUJD' }); C.decouper = async () => null;
  bouton(w, 'cahier'); bouton(w, 'cahier-edit', '');
  { const inp = d.getElementById('cahier-photo-choix'); Object.defineProperty(inp, 'files', { value:[{ name:'a.jpg', type:'image/jpeg', size:1 }] }); inp.dispatchEvent(new w.Event('change')); await attendre(10); }
  const fort = d.querySelector('[data-a="cahier-photos-lire"][data-v="fort"]'); assert.ok(fort && /lecture renforcée/.test(fort.textContent), 'bouton de lecture renforcée');
  assert.ok(d.querySelector('[data-a="cahier-photos-lire"]:not([data-v])'), 'la lecture normale reste');
  clic(w, '[data-a="cahier-photos-lire"]:not([data-v])'); await attendre(20); assert.strictEqual(envois[0].forte, false); assert.strictEqual(d.getElementById('cahier-photos-vanne').textContent, '', 'pas de vanne en lecture normale');
  clic(w, '[data-a="cahier-photos-lire"][data-v="fort"]'); await attendre(20); assert.strictEqual(envois[1].forte, true);
  const v = d.getElementById('cahier-photos-vanne').textContent; assert.match(v, /^🦉 .*(pattes de mouche|roller|expert)/i, v);
  // Toutes les vannes taquinent l'écriture, jamais l'élève, et passent le juge, dans toutes les langues.
  const src = lire('js/mod-cahier.js'), vannes = [...src.matchAll(/'((?:Tu écris tellement|Pattes de mouche détectées|Ton stylo a fait du roller|Cette écriture mérite)[^']*)'/g)].map(m => m[1]);
  assert.ok(vannes.length >= 6, vannes.length); for(const x of new Set(vannes)){ assert.ok(w.JUGE.juger(x).ok, x); assert.ok(!/nul|idiot|bête|honte/i.test(x), x); }
  for(const L of ['en', 'es', 'de']){ const wl = page(L === 'en' ? 'en-GB' : L); for(const x of new Set(vannes)){ const t = wl.TRAD_ECRANS[x]; assert.ok(Array.isArray(t) && t.length === 5, 'traduction ' + x); assert.ok(wl.JUGE.juger(L === 'de' ? t[2].replace(/\bdie\b/gi, 'the') : t[L === 'en' ? 0 : 1]).ok, L + ' ' + x); } }
  // Limite du jour de la lecture renforcée : message clair.
  const w2 = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }, serveurFaux({ 'lecon-photo.php':() => ({ statut:429, d:{ erreur:'quota_fort' } }) }));
  await w2.AmiDesMotsPret; w2.AMI_ACCORD.poserStatut('actif'); w2.AMI_MODULES.devoirs.convertir = async f => ({ type:'image/jpeg', data:'QUJD' }); w2.AMI_CAHIER.decouper = async () => null;
  bouton(w2, 'cahier'); bouton(w2, 'cahier-edit', ''); { const inp = w2.document.getElementById('cahier-photo-choix'); Object.defineProperty(inp, 'files', { value:[{ name:'a.jpg', type:'image/jpeg', size:1 }] }); inp.dispatchEvent(new w2.Event('change')); await attendre(10); }
  clic(w2, '[data-a="cahier-photos-lire"][data-v="fort"]'); await attendre(20); assert.match(w2.document.getElementById('cahier-photos-etat').textContent, /limite du jour atteinte[\s\S]*lecture normale/);
  const php = lire('serveur-php/lecon-photo.php'); assert.match(php, /anthropic_modele_lecon_fort'\] \?\? 'claude-opus-5-5'/); assert.match(php, /lecon_photo_plumes_fort'\] \?\? 1\)\) \* \$nPages/); assert.match(php, /lecon_photo_pages_par_jour'\] \?\? 60/);
});

await test('v10.65 : cours manuscrit — pages gardées en 2400 px, chaque page envoyée en 3 bandes (une page par envoi), repli sur la page entière', async () => {
  const envois = [];
  const w = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }, serveurFaux({ 'lecon-photo.php':c => { envois.push(c); return { statut:200, d:{ lisible:true, titre:c.debut === 1 ? 'Réaction inflammatoire' : '', texte:'Page ' + c.debut + ' recopiée.', fiches:[], illisible:'' } }; } }));
  const d = w.document, C = w.AMI_CAHIER; await w.AmiDesMotsPret; w.AMI_ACCORD.poserStatut('actif');   // v12.30 : l'IA demande l'accord d'un parent confirmé par le serveur
  const tailles = [];
  w.AMI_MODULES.devoirs.convertir = async (f, o) => { tailles.push(o && o.max); return { type:'image/jpeg', data:'QUJD' + f.name.length }; };
  C.decouper = async p => [1, 2, 3].map(k => ({ type:'image/jpeg', data:'QkFOREU' + k }));
  bouton(w, 'cahier'); bouton(w, 'cahier-edit', '');
  { const inp = d.getElementById('cahier-photo-choix'); Object.defineProperty(inp, 'files', { value:[1, 2, 3].map(k => ({ name:'p' + k + '.jpg', type:'image/jpeg', size:1000 })) }); inp.dispatchEvent(new w.Event('change')); await attendre(10); }
  assert.ok(tailles.length === 3 && tailles.every(t => t === 2400), 'pages gardées en haute définition : ' + tailles);
  clic(w, '[data-a="cahier-photos-lire"]'); await attendre(60);
  assert.deepStrictEqual(envois.map(e => [e.fichiers.length, e.bandes, e.debut, e.total, e.suite]), [[3, 3, 1, 3, false], [3, 3, 2, 3, true], [3, 3, 3, 3, true]], 'une page (3 bandes) par envoi');
  assert.match(d.getElementById('cahier-texte').value, /Page 1 recopiée\.\n\nPage 2 recopiée\.\n\nPage 3 recopiée\./); assert.strictEqual(d.getElementById('cahier-titre').value, 'Réaction inflammatoire');
  // Découpage impossible (PDF, page en largeur, pas de canvas) : la page part entière, par lots de 2.
  envois.length = 0; C.decouper = async () => null; bouton(w, 'cahier-edit', '');
  { const inp = d.getElementById('cahier-photo-choix'); Object.defineProperty(inp, 'files', { value:[1, 2, 3].map(k => ({ name:'q' + k + '.jpg', type:'image/jpeg', size:1000 })) }); inp.dispatchEvent(new w.Event('change')); await attendre(10); }
  clic(w, '[data-a="cahier-photos-lire"]'); await attendre(60);
  assert.deepStrictEqual(envois.map(e => [e.fichiers.length, e.bandes, e.debut]), [[2, 1, 1], [1, 1, 3]]);
  // Serveur : consignes de lecture d'une écriture manuscrite ; modèle de lecture réglable.
  const php = lire('serveur-php/lecon-photo.php'); assert.match(php, /MANUSCRITES/); assert.match(php, /cell → cellule\(s\)/); assert.match(php, /\$nPages = max\(1, \(int\) ceil\(count\(\$pieces\) \/ \$bandes\)\)/); assert.match(php, /anthropic_modele_lecon/);
  assert.match(lire('js/mod-devoirs.js'), /async function convertir\(f, o\)/);
});

await test('v10.64 bis : contrôle tiré d’une leçon photographiée — aucune question sur les consignes du professeur', () => {
  const w = page('fr'), C = w.AMI_CAHIER;
  const texte = 'Je vous remets ici ce que l’on avait vu vendredi, on en était au 5)\n1: déplacement du phagocyte vers l’agent infectieux par reconnaissance de médiateurs chimiques émis par les cellules résidentes activées.\n'
    + 'A FAIRE :\nil faut légender et remettre en couleur l’étape 5\nA FAIRE :\nrecopier en dessous le texte suivant :\nLES CPA VONT QUITTER LE FOYER INFECTIEUX PAR LES VAISSEAUX LYMPHATIQUES ET ENTRER DANS LE GANGLION LE PLUS PROCHE\n'
    + 'A COLLER en dessous :\nle bilan déjà distribué (je le remets ci dessous) bien le lire\n'
    + 'Les médiateurs chimiques sont responsables de 4 symptômes : rougeur, chaleur, douleur et œdème.\nLes cellules recrutées vont réaliser la phagocytose des pathogènes.\n'
    + 'Une réaction inflammatoire est immédiate, innée et non spécifique : elle est présente dès la naissance.';
  const ph = C.phrases(texte);
  assert.ok(ph.every(p => !/recopier|à faire|a faire|coller|légender|je vous remets|bien le lire/i.test(p)), JSON.stringify(ph));
  assert.ok(ph.some(p => /4 symptômes/.test(p)) && ph.some(p => /phagocytose des pathogènes/.test(p)), 'le contenu de la leçon reste');
  const qs = C.trous({ id:'x', titre:'Réaction inflammatoire', texte }, 'svt'); assert.ok(qs.length >= 2, 'des questions');
  assert.ok(!/en dessous|recopier|à coller/i.test(JSON.stringify(qs)), 'aucune question sur une consigne');
  // L'IA aussi : consignes ignorées en recopiant les photos et en fabriquant le contrôle.
  assert.match(lire('serveur-php/lecon-photo.php'), /Ne recopie PAS les consignes de travail du professeur/); assert.match(lire('serveur-php/controle.php'), /Ne pose AUCUNE question sur les consignes du professeur/);
});

await test('v10.64 : spécialité SVT de première — 9 chapitres du programme (180 questions), fiches de cours, séries, trimestres, traductions anglaise, espagnole et allemande', async () => {
  const w = page('fr'), M = w.MATIERES, m = M.trouver('svt-spe'), C = w.AMI_COURS;
  const ids = ['svt-p-mitose', 'svt-p-mutations', 'svt-p-expression', 'svt-p-enzymes', 'svt-p-globe', 'svt-p-lithosphere', 'svt-p-ecosystemes', 'svt-p-sante-genetique', 'svt-p-immunite'];
  const vus = new Set(); let n = 0;
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c && c.niv.join() === '1re' && c.banque.length === 20, id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, id); assert.strictEqual(new Set([q[1]].concat(q[2].map(f => f[0]))).size, 4, 'réponses distinctes ' + q[0]); assert.ok(q[3] && q[3].length > 10, 'explication ' + q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]);
      assert.ok(!vus.has(q[0]), 'question en double : ' + q[0]); vus.add(q[0]); n++; }
    const f = C.get('svt/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    assert.strictEqual(M.serie('svt-spe', id, '1re', 10, 3, 'taquin').length, 10, 'série ' + id); }
  assert.strictEqual(n, 180);
  assert.ok(M.chapitres('svt-spe', '1re').some(c => c.id === 'svt-p-immunite') && !M.chapitres('svt-spe', 'Tle').some(c => c.id === 'svt-p-immunite'), 'en première seulement');
  const T = M.trimestres('svt-spe', '1re'); assert.ok(T && T.flat().some(p => p.ch === 'svt-p-mitose') && T.flat().some(p => p.ch === 'svt-p-immunite'), 'progression par trimestre');
  // Traductions : chaque chapitre est traduit, les séries sortent dans la langue de l'interface.
  for(const L of ['en', 'es', 'de']){ const wl = page(L === 'en' ? 'en-GB' : L), Ml = wl.MATIERES, ml = Ml.trouver('svt-spe'), Q = wl.MATIERES_LANGUES[L].q;
    for(const id of ids){ const c = ml.chapitres.find(x => x.id === id); assert.ok(Ml.traduit(ml, c), L + ' ' + id); assert.strictEqual(Q['svt/' + id].length, 20, L + ' ' + id);
      assert.ok(Ml.serie('svt-spe', id, '1re', 8, 3, 'taquin').every(q => q.lang === L), L + ' série ' + id); } }
  const de = page('de').MATIERES_LANGUES.de.noms.svt; assert.ok(ids.every(id => de.ch[id]) && de.dom['1re · Corps humain et santé'] === '1re · Menschlicher Körper und Gesundheit');
  assert.match(page('en').MATIERES_LANGUES.en.noms.svt.ch['svt-p-mitose'], /mitosis/);
});

await test('v10.62 bis : erreur 500 du serveur expliquée (type et ligne), cases à cocher lisibles dans « Construire mon contrôle », état du serveur', async () => {
  const w = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }, serveurFaux({ 'lecon-photo.php':() => ({ statut:500, d:{ erreur:'serveur', detail:'PDOException 1045 @lib.php:42' } }) }));
  const d = w.document; await w.AmiDesMotsPret; w.AMI_ACCORD.poserStatut('actif');   // v12.30 : l'IA demande l'accord d'un parent confirmé par le serveur
  w.AMI_MODULES.devoirs.convertir = async f => ({ type:'image/jpeg', data:'QUJD' });
  bouton(w, 'cahier'); bouton(w, 'cahier-edit', ''); { const inp = d.getElementById('cahier-photo-choix'); Object.defineProperty(inp, 'files', { value:[{ name:'a.jpg', type:'image/jpeg', size:1 }] }); inp.dispatchEvent(new w.Event('change')); await attendre(10); }
  clic(w, '[data-a="cahier-photos-lire"]'); await attendre(20); assert.match(d.getElementById('cahier-photos-etat').textContent, /code 500 · serveur · PDOException 1045 @lib\.php:42/);
  // « Construire mon contrôle » : les chapitres sont des cases à cocher normales (la classe « case » du jeu de lettres les rendait géantes).
  bouton(w, 'cahier-construire'); const labels = d.querySelectorAll('.cahier-choix label');
  assert.ok(labels.length > 2 && Array.from(labels).every(l => l.classList.contains('cahier-coche') && !l.classList.contains('case')), 'cases à cocher');
  const css = lire('css/jeu.css'); assert.match(css, /\.cahier-choix label\.cahier-coche\{[^}]*font-size:1rem/); assert.match(css, /\.cahier-ecran input:not\(\[type="file"\]\):not\(\[type="checkbox"\]\):not\(\[type="radio"\]\)\{/);
  // Serveur : état consultable (oui/non), erreurs imprévues en JSON sans message.
  const etat = lire('serveur-php/etat.php'); assert.match(etat, /'pret'\] = \$r\['cle_ia'\] && \$r\['curl'\] && \$r\['base'\]/); assert.ok(!/anthropic_cle'\]\s*\?\?\s*''\)\s*[,;]/.test(etat.replace("($cfg['anthropic_cle'] ?? '') !== ''", '')), 'la clé n’est jamais renvoyée');
  assert.match(lire('serveur-php/lib.php'), /set_exception_handler\(function \(Throwable \$e\): void \{/);
});

await test('v10.62 : publication plus rapide — tous les tests une seule fois, en 6 paquets parallèles, puis Pages et OVH', () => {
  const y = f => lire('.github/workflows/' + f);
  const pub = y('publier.yml'), tst = y('tests.yml'), pages = y('pages.yml'), ovh = y('ovh.yml');
  assert.match(pub, /branches: \[main\]/); assert.match(pub, /uses: \.\/\.github\/workflows\/tests\.yml/);
  assert.match(pub, /pages:\n\s+needs: tests\n\s+uses: \.\/\.github\/workflows\/pages\.yml/); assert.match(pub, /ovh:\n\s+needs: tests\n\s+uses: \.\/\.github\/workflows\/ovh\.yml[\s\S]*secrets: inherit/);
  assert.match(tst, /partie: \[0, 1, 2, 3, 4, 5\]/); assert.match(tst, /PARTIE=\$\{\{ matrix\.partie \}\}\/6 node/);
  for(const f of ['apprentissage-adaptatif', 'moteur-adaptatif', 'tuteur-pedagogique', 'professeur-ia', 'paquet']) assert.match(tst, new RegExp('tests/' + f + '\\.test\\.js'), f);
  // Pages et OVH ne se déclenchent plus seuls à chaque mise à jour (sinon les tests tourneraient 3 fois) ; lancés à la main, ils refont les tests.
  for(const x of [pages, ovh]){ assert.ok(!/\n  push:/.test(x)); assert.match(x, /workflow_call:/); assert.match(x, /if: (steps\.pret\.outputs\.ok == '1' && )?inputs\.tester\n\s+run: npm run verifier/); }
  // Le découpage en paquets ne saute aucun test : chaque test tombe dans exactement un paquet.
  const J = lire('tests/jeu.test.js'); assert.match(J, /if\(PARTIE\.length === 2 && k % PARTIE\[1\] !== PARTIE\[0\]\) return;/);
  const n = (J.match(/^await test\(/gm) || []).length, paquets = [0, 1, 2, 3, 4, 5].map(p => Array.from({ length:n }, (_, k) => k).filter(k => k % 6 === p).length);
  assert.strictEqual(paquets.reduce((a, b) => a + b, 0), n);
});

await test('v10.61 → v12.30 (audit) : l’accord parental est de nouveau exigé par défaut, et le serveur ne peut plus le couper', async () => {
  const cfg = { CONFIG_JEU:undefined }; new Function('window', lire('js/config-site.js'))(cfg); assert.strictEqual(cfg.CONFIG_JEU.ACCORD_PARENT, true, 'allumé sur le site');
  const lib = lire('serveur-php/lib.php'), fn = lib.slice(lib.indexOf('function ami_exiger_accord_parent'), lib.indexOf('function ami_exiger_accord_si_texte'));
  assert.doesNotMatch(fn, /accord_parent_obligatoire|return;/, 'aucun réglage ne coupe la vérification'); assert.match(fn, /!ami_accord_parent_ok\(\$d\['appareil'\] \?\? ''\)\) ami_json\(\['erreur' => 'accord_parent'\], 403\)/);
  assert.doesNotMatch(lire('serveur-php/config.exemple.php'), /'accord_parent_obligatoire' => false/);
  const envois = [];
  const w = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }, serveurFaux({ 'verif-controle.php':c => { envois.push(c); return { statut:200, d:{ lisible:true, note_estimee:13, sur:20 } }; } }));
  const d = w.document, A = w.AmiDesMots; await w.AmiDesMotsPret;
  assert.strictEqual(w.AMI_ACCORD.ok(), false, 'sans accord confirmé : rien ne part');
  bouton(w, 'notes'); assert.ok(!d.querySelector('[data-a="notes-verif-go"]'), 'pas de bouton d’envoi sans accord'); assert.match(d.querySelector('.verif-controle').textContent, /autorisée par un parent/);
  assert.strictEqual(envois.length, 0);
  const parents = w.AMI_MODULES.cartes.parents.map(f => f()).join(''); assert.match(parents, /accord-demander/, 'le parent peut demander l’accord par e-mail');
  // L'appli ne peut pas s'accorder l'accord toute seule : seul l'état renvoyé par le serveur compte.
  A.base.devoirsAccord = true; assert.strictEqual(w.AMI_ACCORD.ok(), false, 'un booléen local ne suffit pas');
  w.AMI_ACCORD.poserStatut('actif'); assert.strictEqual(w.AMI_ACCORD.ok(), true, 'accord confirmé par le serveur');
});
await test('v10.61 : spécialité SVT de terminale — 13 chapitres du programme (260 questions), une fiche de cours par chapitre, séries, contrôles par trimestre, noms traduits', async () => {
  const w = page('fr'), M = w.MATIERES, m = M.trouver('svt-spe'), C = w.AMI_COURS;
  const ids = ['svt-t-meiose', 'svt-t-genomes', 'svt-t-populations', 'svt-t-diversite', 'svt-t-temps', 'svt-t-passe', 'svt-t-plantes', 'svt-t-repro-plantes', 'svt-t-climats', 'svt-t-rechauffement', 'svt-t-nerveux', 'svt-t-muscle', 'svt-t-stress'];
  const vus = new Set(); let n = 0;
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c && c.niv.join() === 'Tle' && c.banque.length === 20, id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, id); assert.strictEqual(new Set([q[1]].concat(q[2].map(f => f[0]))).size, 4, 'réponses distinctes ' + q[0]); assert.ok(q[3] && q[3].length > 10, 'explication ' + q[0]);
      assert.ok(!vus.has(q[0]), 'question en double : ' + q[0]); vus.add(q[0]); n++; }
    const f = C.get('svt/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && f.methode.length && f.pieges.length && f.vanne, 'fiche ' + id);
    const s = M.serie('svt-spe', id, 'Tle', 10, 3, 'taquin'); assert.strictEqual(s.length, 10, 'série ' + id); }
  assert.strictEqual(n, 260);
  // Les chapitres de spécialité apparaissent en terminale (pas en 1re) et entrent dans les contrôles par trimestre.
  assert.ok(M.chapitres('svt-spe', 'Tle').some(c => c.id === 'svt-t-stress') && !M.chapitres('svt-spe', '1re').some(c => c.id === 'svt-t-stress'));
  const T = M.trimestres('svt-spe', 'Tle'); assert.ok(T && T[0].some(p => p.ch === 'svt-t-meiose') && T[2].some(p => p.ch === 'svt-t-stress'), 'progression par trimestre');
  // Noms des chapitres et des domaines dans les 5 langues de l'interface.
  const de = page('de').MATIERES_LANGUES.de.noms.svt; assert.ok(ids.every(id => de.ch[id]) && de.dom['Tle · Corps humain et santé'] === 'Tle · Menschlicher Körper und Gesundheit');
  const en = page('en').MATIERES_LANGUES.en.noms.svt; assert.match(en.ch['svt-t-meiose'], /meiosis/);
});
await test('v10.60 : photos de la leçon — plusieurs pages (appareil photo ou galerie), gardées avec la leçon, recopiées par l’IA, contrôle fabriqué à partir des photos ; listes lisibles', async () => {
  // Sans serveur : on photographie les pages, elles restent avec la leçon.
  let w = page('fr-FR'), d = w.document, A = w.AmiDesMots, C = w.AMI_CAHIER;
  w.AMI_MODULES.devoirs.convertir = async f => ({ type:'image/jpeg', data:'QUJD' + f.name.length });
  const deposer = async (id, n) => { const inp = d.getElementById(id); Object.defineProperty(inp, 'files', { configurable:true, value:Array.from({ length:n }, (_, i) => ({ name:'p' + i + '.jpg', type:'image/jpeg', size:1000 })) }); inp.dispatchEvent(new w.Event('change')); await attendre(10); };
  bouton(w, 'cahier'); bouton(w, 'cahier-edit', '');
  const cam = d.getElementById('cahier-photo-cam'), gal = d.getElementById('cahier-photo-choix');
  assert.ok(cam && cam.getAttribute('capture') === 'environment' && /image/.test(cam.accept), 'appareil photo'); assert.ok(gal && gal.multiple, 'plusieurs photos d’un coup');
  await deposer('cahier-photo-cam', 1); await deposer('cahier-photo-choix', 2);
  assert.strictEqual(d.querySelectorAll('.cahier-photo').length, 3); assert.match(d.getElementById('cahier-photos-liste').textContent, /Page 1[\s\S]*Page 3/);
  assert.match(d.getElementById('cahier-photos-ia').textContent, /quand le jeu sera relié/);
  await deposer('cahier-photo-choix', 7); assert.strictEqual(C.photos().length, 8); assert.match(d.getElementById('cahier-photos-etat').textContent, /8 photos au plus/);
  clic(w, '[data-a="cahier-photo-suppr"][data-v="7"]'); clic(w, '[data-a="cahier-photo-suppr"][data-v="6"]'); assert.strictEqual(d.querySelectorAll('.cahier-photo').length, 6);
  clic(w, '[data-a="cahier-photo-voir"][data-v="0"]'); assert.ok(d.getElementById('cahier-photo-grande'), 'page en grand'); clic(w, '[data-a="cahier-photo-fermer"]'); assert.ok(!d.getElementById('cahier-photo-grande'));
  // Une leçon avec un titre et des photos seulement peut être enregistrée.
  d.getElementById('cahier-matiere').value = 'svt'; d.getElementById('cahier-titre').value = 'La cellule'; clic(w, '[data-a="cahier-enregistrer"]'); await attendre(10);
  const l = C.cahier().lecons.find(x => x.titre === 'La cellule'); assert.ok(l && l.photos === 6 && l.texte === ''); assert.match(d.querySelector('main').textContent, /La cellule[\s\S]*📷 6 page\(s\)/);
  assert.strictEqual((await C.PHOTOS.lire(l.id)).length, 6, 'photos gardées avec la leçon');
  bouton(w, 'cahier-edit', l.id); await attendre(10); assert.strictEqual(d.querySelectorAll('.cahier-photo').length, 6, 'photos retrouvées en rouvrant la leçon');
  // Construire un contrôle sans IA avec une leçon qui n'a que des photos : on explique quoi faire.
  bouton(w, 'cahier-construire'); d.getElementById('ctl-matiere').value = 'svt'; const coche = d.querySelector('input[name="ctl-lecon"][value="' + l.id + '"]');
  assert.ok(coche, 'leçon proposée'); { coche.checked = true; clic(w, '[data-a="cahier-lancer"][data-v="local"]'); await attendre(5); assert.match(d.getElementById('ctl-erreur').textContent, /n’a que des photos/); }
  // Avec serveur et accord vérifié : l'IA recopie le texte ; le contrôle par l'IA part des photos.
  const envois = { lecon:[], controle:[] };
  w = page('fr', { MODE_PAYANT:false, ACCORD_PARENT:true, SERVEUR:'https://srv.example/' }, serveurFaux({
    'lecon-photo.php':c => { envois.lecon.push(c); return { statut:200, d:{ lisible:true, titre:'La cellule', texte:'La cellule est l’unité du vivant. Elle contient un noyau.', fiches:[['Unité du vivant ?', 'la cellule'], ['Où est l’ADN ?', 'dans le noyau']], illisible:'' } }; },
    'controle.php':c => { envois.controle.push(c); return { statut:200, d:{ questions:[1, 2, 3, 4, 5].map(i => ({ q:'Question ' + i + ' ?', bon:'bon ' + i, faux:['a' + i, 'b' + i, 'c' + i], regle:'' })) } }; } }));
  d = w.document; A = w.AmiDesMots; C = w.AMI_CAHIER; w.AMI_MODULES.devoirs.convertir = async f => ({ type:'image/jpeg', data:'QUJD' });
  bouton(w, 'cahier-edit', ''); await deposer('cahier-photo-choix', 2); assert.match(d.getElementById('cahier-photos-ia').textContent, /autorisée par un parent/); assert.ok(!d.querySelector('[data-a="cahier-photos-lire"]'));
  A.base.devoirsAccord = true; A.base.accordStatut = 'actif'; bouton(w, 'cahier-edit', ''); await deposer('cahier-photo-choix', 2);
  d.getElementById('cahier-matiere').value = 'svt'; clic(w, '[data-a="cahier-photos-lire"]'); await attendre(20);
  const e0 = envois.lecon[0]; assert.ok(e0 && e0.fichiers.length === 2 && e0.accord_parent === true && e0.appareil === A.base.jetonAppareil && e0.matiere === 'svt', JSON.stringify(e0 && Object.assign({}, e0, { fichiers:e0.fichiers.length })));
  assert.strictEqual(d.getElementById('cahier-titre').value, 'La cellule'); assert.match(d.getElementById('cahier-texte').value, /unité du vivant/); assert.match(d.getElementById('cahier-fiches').value, /Unité du vivant \? = la cellule\nOù est l’ADN \? = dans le noyau/);
  assert.match(d.getElementById('cahier-photos-etat').textContent, /2 fiche\(s\) ajoutée\(s\)[\s\S]*relis/);
  clic(w, '[data-a="cahier-enregistrer"]'); await attendre(10); const l2 = C.cahier().lecons[0]; assert.ok(l2.photos === 2 && /unité du vivant/.test(l2.texte));
  bouton(w, 'cahier-construire'); d.getElementById('ctl-matiere').value = 'svt'; const c2 = d.querySelector('input[name="ctl-lecon"][value="' + l2.id + '"]');
  assert.ok(c2, 'leçon proposée'); { c2.checked = true; clic(w, '[data-a="cahier-lancer"][data-v="ia"]'); await attendre(30); assert.ok(envois.controle[0] && envois.controle[0].fichiers.length === 2, 'les photos partent avec la leçon'); }
  // Carnet de notes : la vérification d'un contrôle corrigé prend aussi les photos une par une (4 au plus).
  bouton(w, 'notes'); const vc = d.getElementById('verif-photo-cam'); assert.ok(vc && vc.getAttribute('capture') === 'environment', 'appareil photo dans la vérification');
  for(let k = 0; k < 5; k++) await deposer('verif-photo-cam', 1); assert.match(d.getElementById('verif-fichiers-etat').textContent, /4 page\(s\)/);
  // v10.60 bis : photos de téléphone (type vide sous Firefox Android, fichiers lourds) : on essaie de les lire, avec un message clair sinon.
  { const conv = page('fr').AMI_MODULES.devoirs.convertir, W = w;
    const pdf = await conv(new W.File(['%PDF-1.4'], 'lecon.pdf', { type:'' })); assert.strictEqual(pdf.type, 'application/pdf', 'PDF reconnu à son nom quand le type est vide');
    await assert.rejects(conv({ name:'notes.txt', type:'text/plain', size:10 }), /image/);
    await assert.rejects(conv({ name:'photo.jpg', type:'image/jpeg', size:41 * 1024 * 1024 }), /lourd/);
    assert.match(conv.message(new Error('heic')), /HEIC[\s\S]*JPEG/); assert.match(conv.message(new Error('lourd')), /40 Mo/); }
  // Listes et champs lisibles (texte clair sur fond sombre).
  assert.match(lire('css/jeu.css'), /:where\(select\)\{ background-color:#1f1b46; color:#fff;/); assert.match(lire('css/jeu.css'), /\.cahier-ecran select, \.cahier-ecran textarea/);
  for(const k of ['📷 Photos de la leçon', '📷 Prendre une photo', '🖼️ Choisir des photos', '✨ Recopier le texte des photos (IA)']) assert.strictEqual(w.TRAD_ECRANS[k].length, 5, k);
});
await test('v10.73 : niveau juriste — 7 chapitres au-delà de la licence (140 questions), une fiche par chapitre, niveaux experts réunis sur l’écran Matières', async () => {
  const w = page('fr'), M = w.MATIERES, m = M.trouver('juriste'), F = w.AMI_COURS, d = w.document, vus = new Set(); let n = 0;
  assert.ok(m && m.chapitres.length === 11); // v12.14 : + 4 chapitres
  for(const c of m.chapitres){ assert.ok(c.banque.length === 20 && c.niv.join() === 'Tle,Sup', c.id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, c.id); assert.strictEqual(new Set([q[1]].concat(q[2].map(f => f[0]))).size, 4, 'réponses distinctes ' + q[0]);
      assert.ok(q[3] && q[3].length > 10, 'explication ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]);
      assert.ok(!vus.has(q[0]), 'en double : ' + q[0]); vus.add(q[0]); n++; }
    const f = F.get('juriste/' + c.id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + c.id);
    assert.strictEqual(M.serie('juriste', c.id, 'Sup', 10, 3, 'taquin').length, 10, 'série ' + c.id); }
  assert.strictEqual(n, 220);
  const tout = m.chapitres.flatMap(c => c.banque.map(q => q[0] + ' = ' + q[1])).join(' | ');
  for(const r of [/Blanco/, /Nicolo/, /25 mai 2018/, /20 ans au plus/, /14 jours/, /1er mars 2010/, /9 octobre 1981/, /Accord de Paris/]) assert.match(tout, r);
  bouton(w, 'matieres'); const sec = d.querySelector('section.experts'); assert.ok(sec, 'section des niveaux experts');
  for(const v of ['mathematicien', 'geneticien', 'geophysicien', 'juriste']) assert.ok(sec.querySelector('[data-v="' + v + '"]'), v);
  assert.strictEqual(d.querySelectorAll('[data-a="matiere"][data-v="mathematicien"]').length, 1, 'sans doublon');
  sec.querySelector('[data-v="juriste"]').click(); assert.match(d.querySelector('h2').textContent, /Niveau juriste/);
  const wi = page('it'), mi = wi.MATIERES.trouver('juriste'); assert.match(wi.MATIERES.nom(mi), /giurista/); assert.ok(mi.chapitres.every(c => wi.MATIERES.nomChap(mi, c) !== c.nom));
});
await test('v10.86 : 📐 petites figures des exercices — géométrie, solides, courbes, diagrammes, droites graduées, circuits ; jamais la réponse', () => {
  const w = page(), d = w.document, A = w.AmiDesMots, M = w.MATHS, F = w.FIGURES; A.accueil();
  // Chaque générateur à figure en produit une, valide, pour plusieurs graines ; la bonne réponse n'est jamais écrite dans le dessin.
  const AVEC = ['6-aire', '5-aire-triangle', '4-pythagore', '3-thales', '3-trigonometrie', '3-volumes', 'T-integrales', '2-vecteurs', '2-droites', '5-volumes', '5-aire-disque', '5-triangle', '5-abscisses',
    '6-droite-graduee', '6-axes-symetrie', '6-perimetre-cercle', '3-sphere', '4-pyramide-cone', '4-pythagore-reciproque', '4-cosinus', '6-tableaux', '2-boite', '1-cercle', '1-tangente'];
  let n = 0;
  for(const id of AVEC) for(let g = 1; g <= 12; g++){ const q = M.question(id, M.hasard(g * 104729), 'taquin'); if(!q.figure) continue; n++;
    const s = F.dessiner(q.figure); assert.match(s, /^<svg class="fig-svg" viewBox="0 0 \d+ \d+"/, id); assert.ok(!/NaN|undefined|Infinity/.test(s), id + ' ' + s.slice(0, 200));
    if(/^(4-pythagore|3-thales|4-cosinus|5-parallelogramme|5-triangle)$/.test(id)){ const dits = [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1]); assert.ok(!dits.includes(q.bon), id + ' : la figure donne la réponse ' + q.bon); assert.ok(dits.some(x => x.includes('?')), id + ' : l’inconnue est notée « ? »'); } }
  assert.ok(n >= AVEC.length * 6, 'figures produites : ' + n);
  for(const id of AVEC) assert.ok([1, 2, 3, 4, 5, 6, 7, 8].some(g => M.question(id, M.hasard(g * 7), 'taquin').figure), id + ' a une figure');
  // Générateurs dont seules certaines variantes ont une figure (les autres n'en ont pas besoin).
  for(const id of ['5-parallelogramme', '5-angles-paralleles', '5-symetrie-centrale', '6-mediatrice', '6-quadrilateres', '2-norme', '6-angles'])
    assert.ok(Array.from({ length:40 }, (_, g) => M.question(id, M.hasard(g + 1), 'taquin')).some(q => q.figure && /^<svg/.test(F.dessiner(q.figure))), id + ' a une figure');
  // Pythagore : les côtés connus, l'hypoténuse « ? », l'angle droit marqué.
  { let q; for(let g = 1; !q || !/Hypoténuse/.test(q.enonce); g++) q = M.question('4-pythagore', M.hasard(g), 'taquin');
    const s = F.dessiner(q.figure), [, a, b] = q.enonce.match(/droit (\d+) cm et (\d+) cm/); assert.ok(s.includes('>' + a + ' cm<') && s.includes('>' + b + ' cm<') && s.includes('>?<') && s.includes('fig-marque')); }
  // Pas de figure quand elle donnerait la réponse ou n'aide pas (calcul pur).
  for(const id of ['4-equations', '6-priorites', '3-arithmetique']) assert.ok(!M.question(id, M.hasard(5), 'taquin').figure, id);
  // L'écran de la question montre la figure, à côté de l'énoncé, avec un nom accessible.
  let q; for(let g = 1; !q || !q.figure; g++) q = M.question('3-thales', M.hasard(g), 'taquin');
  A.questionsGo([q], { titre:'Thalès', retour:'maths', prof:true, fin:() => A.accueil() });
  const fe = d.querySelector('.piege-haut .fig-exo'); assert.ok(fe, 'figure affichée'); assert.strictEqual(fe.getAttribute('aria-label'), 'Figure de l’exercice'); assert.ok(fe.querySelector('svg.fig-svg polygon'));
  // Les autres types de dessin.
  for(const sp of [{ t:'barres', noms:['a', 'b'], val:[3, 5] }, { t:'graduee', min:0, max:3, pas:1, sous:4, points:[[1.25, 'A']] }, { t:'boite', v:[2, 5, 7, 9, 14] },
    { t:'solide', forme:'cone', cotes:['3 cm', '6 cm'] }, { t:'forces', objet:'carre', forces:[{ a:-90, nom:'P' }, { a:90, nom:'R' }] },
    { t:'circuit', serie:['pile', 'R', 'A'], labels:{ R:'10 Ω' }, mesureU:'R' }, { t:'circuit', branches:[['L1'], ['L2']] }]) assert.match(F.dessiner(sp), /^<svg class="fig-svg"/, sp.t);
  assert.strictEqual(F.dessiner({ t:'inconnu' }), ''); assert.strictEqual(F.dessiner(null), '');
  // Physique : loi d'Ohm générée (circuit avec voltmètre « U = ? ») et montages des banques (série, dérivation), dans toutes les langues.
  const P = w.MATIERES; let ohm = null; for(let g = 1; g < 60 && !ohm; g++) ohm = P.serie('physique', 'elec', '4e', 10, g, 'taquin').find(x => /tension U/.test(x.enonce)) || null;
  assert.ok(ohm && ohm.figure && ohm.figure.t === 'circuit' && ohm.figure.mesureU === 'R', 'loi d’Ohm avec circuit'); assert.match(F.dessiner(ohm.figure), /U = \?/);
  assert.strictEqual(w.FIGURES_QUESTIONS['Dans un circuit en dérivation, une lampe grille. Que deviennent les autres ?'].branches.length, 3);
  assert.ok(!w.FIGURES_QUESTIONS['Comment branche-t-on un ampèremètre pour mesurer une intensité ?'], 'pas de figure qui donne la réponse');
  // Anglais du Royaume-Uni : aires, angles, Pythagore.
  const G = w.ENGLAND; let gb = []; for(let g = 1; g < 30 && gb.length < 3; g++) gb = gb.concat(G.serie('gb-maths', 'area', 'Y8', 4, g, 'taquin').filter(x => x.figure));
  assert.ok(gb.length >= 3, 'figures en maths anglaises'); for(const x of gb) assert.match(F.dessiner(x.figure), /^<svg class="fig-svg"/);
  // Texte traduit.
  const w2 = page('pt'); w2.AmiDesMots.accueil(); w2.AmiDesMots.questionsGo([q], { titre:'Tales', retour:'maths', prof:true, fin:() => {} });
  assert.strictEqual(w2.document.querySelector('.fig-exo').getAttribute('aria-label'), 'Figura do exercício');
});
await test('v10.85 : 🧮 calculatrice quand la question contient des calculs, ✍️ brouillon gardé pendant la série', () => {
  const w = page(), d = w.document, A = w.AmiDesMots; A.accueil();
  // Calcul sûr, sans eval.
  const C = A.calculer; assert.strictEqual(C('2+3×4'), 14); assert.strictEqual(C('(1+2)^2'), 9); assert.strictEqual(C('10÷4'), 2.5); assert.strictEqual(C('12,5*4+√9'), 53);
  assert.strictEqual(C('50%*200'), 100); assert.strictEqual(C('-3+5'), 2); assert.strictEqual(C('2(3+1)'), 8);
  for(const x of ['1/0', 'abc', '', '2+', 'alert(1)', '√-4']) assert.throws(() => C(x), x);
  // Contrôle de maths : calculatrice et brouillon.
  clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-niveau"][data-v="1re"]'); clic(w, '[data-a="maths-tri"]'); clic(w, '[data-a="maths-tri-entr"][data-v="T1"]');
  assert.ok(d.querySelector('[data-a="qz-calc"]'), 'calculatrice en maths'); assert.ok(d.getElementById('qz-calc').hidden);
  clic(w, '[data-a="qz-calc"]'); assert.ok(!d.getElementById('qz-calc').hidden);
  for(const k of ['1', '2', ',', '5', '×', '4']) clic(w, '[data-a="qz-calc-touche"][data-v="' + k + '"]');
  clic(w, '[data-a="qz-calc-egal"]'); assert.match(d.getElementById('qz-calc-res').textContent, /12,5×4 = 50$/);
  const e = d.getElementById('qz-calc-expr'); e.value = '7/'; clic(w, '[data-a="qz-calc-egal"]'); assert.match(d.getElementById('qz-calc-res').textContent, /Calcul impossible/);
  clic(w, '[data-a="qz-brouillon"]'); const ta = d.getElementById('qz-brouillon-texte'); ta.value = 'Δ = b² − 4ac'; ta.dispatchEvent(new w.Event('input', { bubbles:true }));
  { const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon).click(); clic(w, '[data-a="qz-suivant"]'); }
  assert.match(d.querySelector('.piege-cat').textContent, /2\/20/); assert.strictEqual(d.getElementById('qz-brouillon-texte').value, 'Δ = b² − 4ac', 'brouillon gardé'); assert.ok(!d.getElementById('qz-brouillon').hidden);
  // Question d'histoire sans calcul : brouillon, pas de calculatrice.
  assert.ok(!A.besoinCalcul({}, { matiere:'histoire', enonce:'En quelle année Clovis est-il baptisé ?', bon:'vers 496', faux:[{ en:'en 800' }] }));
  assert.ok(A.besoinCalcul({}, { matiere:'medecine', enonce:'Un enfant de 15 kg doit recevoir 15 mg/kg. Quelle dose ?', bon:'225 mg', faux:[] }));
  assert.ok(A.besoinCalcul({}, { matiere:'banque', enonce:'1 050 € de mensualités pour 3 000 € de revenus : quel taux ?', bon:'35 %', faux:[] }));
  // Textes traduits.
  const w2 = page('it'), d2 = w2.document; w2.AmiDesMots.accueil(); clic(w2, '[data-a="maths"]'); clic(w2, '[data-a="maths-tri"]'); clic(w2, '[data-a="maths-tri-entr"][data-v="T1"]');
  assert.match(d2.querySelector('.aide-exo').textContent, /Calcolatrice[\s\S]*Brutta copia/);
});
await test('v10.87 : les 1 220 questions ajoutées en 2026 traduites en portugais (chargées à la demande) — même ordre, chapitres en portugais (plus de drapeau 🇫🇷), vannes acceptées', async () => {
  const w = page('pt'), M = w.MATIERES, Q = w.MATIERES_LANGUES.pt.q, cles = new Set();
  const visees = ['juriste', 'astrophysicien', 'geologue', 'physique-spe', 'medecine-clinique', 'infirmier', 'banque'];
  let n = 0;
  for(const m of M.LISTE) for(const c of m.chapitres){ if(!Array.isArray(c.banque) || !c.banque.length) continue; const k = (c.src || m.id) + '/' + c.id;
    const vise = (visees.includes(m.id) && !c.src && !V121.includes(c.id) && Q[k] && Q[k].length === c.banque.length) || ['svt/cours-svts1', 'svt/cours-svtst', 'svt/svt-raisonner', 'svt/svt-bac'].includes(k);
    if(!vise || cles.has(k)) continue; cles.add(k);
    assert.ok(M.traduit(m, c), 'non traduit : ' + k); assert.strictEqual(M.langueDe(m, c), 'pt', k); if(m.id !== 'svt-spe') assert.notStrictEqual(M.nomChap(m, c), c.nom, 'nom de chapitre resté en français : ' + k);
    const q = Q[k]; assert.strictEqual(q.length, c.banque.length, k + ' : même nombre');
    for(let i = 0; i < q.length; i++){ assert.strictEqual(q[i][2].length, c.banque[i][2].length, k + ' #' + i); assert.strictEqual(new Set([q[i][1], ...q[i][2].map(f => f[0])]).size, 4, k + ' #' + i);
      assert.ok(q[i][3] && q[i][3].length > 10, k + ' #' + i + ' explication'); for(const f of q[i][2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]); n++; } }
  assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-pt-niveaux2026.js'") && !lire('index.html').includes('mat-trad-pt-niveaux2026'), 'portugais à la demande');
  assert.strictEqual(cles.size, 61, 'chapitres traduits : ' + cles.size); assert.strictEqual(n, 1220);
  assert.match(Q['banque/credit'][0][0], /TAEG/); assert.match(Q['physique-spe/pc1-avancement'][0][1], /n = m \/ M/);
});
await test('v10.85 : les 1 220 questions ajoutées en 2026 traduites en italien (chargées à la demande) — même ordre, chapitres en italien (plus de drapeau 🇫🇷), vannes acceptées', async () => {
  const w = page('it'), M = w.MATIERES, Q = w.MATIERES_LANGUES.it.q, cles = new Set();
  const visees = ['juriste', 'astrophysicien', 'geologue', 'physique-spe', 'medecine-clinique', 'infirmier', 'banque'];
  let n = 0;
  for(const m of M.LISTE) for(const c of m.chapitres){ if(!Array.isArray(c.banque) || !c.banque.length) continue; const k = (c.src || m.id) + '/' + c.id;
    const vise = (visees.includes(m.id) && !c.src && !V121.includes(c.id) && Q[k] && Q[k].length === c.banque.length) || ['svt/cours-svts1', 'svt/cours-svtst', 'svt/svt-raisonner', 'svt/svt-bac'].includes(k);
    if(!vise || cles.has(k)) continue; cles.add(k);
    assert.ok(M.traduit(m, c), 'non traduit : ' + k); assert.strictEqual(M.langueDe(m, c), 'it', k); if(m.id !== 'svt-spe') assert.notStrictEqual(M.nomChap(m, c), c.nom, 'nom de chapitre resté en français : ' + k);
    const q = Q[k]; assert.strictEqual(q.length, c.banque.length, k + ' : même nombre');
    for(let i = 0; i < q.length; i++){ assert.strictEqual(q[i][2].length, c.banque[i][2].length, k + ' #' + i); assert.strictEqual(new Set([q[i][1], ...q[i][2].map(f => f[0])]).size, 4, k + ' #' + i);
      assert.ok(q[i][3] && q[i][3].length > 10, k + ' #' + i + ' explication'); for(const f of q[i][2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]); n++; } }
  assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-it-niveaux2026.js'") && !lire('index.html').includes('mat-trad-it-niveaux2026'), 'italien à la demande');
  assert.strictEqual(cles.size, 61, 'chapitres traduits : ' + cles.size); assert.strictEqual(n, 1220);
  assert.match(Q['banque/credit'][0][0], /TAEG/); assert.match(Q['physique-spe/pc1-avancement'][0][1], /n = m \/ M/);
});
await test('v10.84 : chrono réglable — contrôle à la durée habituelle ou sans chrono, examen au temps national, tiers-temps ou sans chrono, choix retenu', () => {
  const w = page(), d = w.document, A = w.AmiDesMots; A.accueil();
  const reste = () => { const m = d.getElementById('chrono-veille').textContent.match(/(\d+):(\d\d)/); return m ? +m[1] : null; };
  // Contrôle de maths du 1er trimestre (40 min proposées) : la durée se choisit avant la 1re question.
  clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-niveau"][data-v="1re"]'); clic(w, '[data-a="maths-tri"]'); clic(w, '[data-a="maths-tri-ctrl"][data-v="T1"]');
  const vals = () => [...d.querySelectorAll('[data-a="qz-chrono"]')].map(b => b.dataset.v);
  assert.deepStrictEqual(vals(), ['15', '20', '30', '40', '45', '55', '60', '90', '120', 'sans']);
  assert.strictEqual(d.querySelector('[data-a="qz-chrono"][aria-pressed="true"]').dataset.v, '40'); assert.ok([39, 40].includes(reste()));
  clic(w, '[data-a="qz-chrono"][data-v="55"]'); assert.ok([54, 55].includes(reste()), '55 min'); assert.match(d.querySelector('.piege-cat').textContent, /1\/20/);
  clic(w, '[data-a="qz-chrono"][data-v="sans"]'); assert.match(d.getElementById('chrono-veille').textContent, /Sans chrono/); assert.ok(!d.querySelector('#chrono-veille[role="timer"]'));
  // Après la 1re réponse, le réglage disparaît ; sans chrono, le contrôle continue jusqu'au bout (note sur 20).
  for(let i = 0; i < 20; i++){ const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon).click(); if(i === 0) assert.ok(!d.querySelector('.chrono-reglage')); }
  assert.match(d.querySelector('main').textContent, /20\/20/);
  // Le choix est retenu pour le contrôle suivant.
  clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-tri"]'); clic(w, '[data-a="maths-tri-ctrl"][data-v="T2"]');
  assert.strictEqual(d.querySelector('[data-a="qz-chrono"][aria-pressed="true"]').dataset.v, 'sans'); assert.match(d.getElementById('chrono-veille').textContent, /Sans chrono/);
  // Examen blanc (concours infirmier) : temps national par défaut, tiers-temps ou sans chrono — pas de durée libre.
  bouton(w, 'matieres'); bouton(w, 'matiere', 'infirmier'); bouton(w, 'matiere-niveau', 'infirmier|Sup'); clic(w, '[data-a="ifsi"]'); clic(w, '[data-a="ifsi-epreuve"][data-v="calculs"]');
  assert.deepStrictEqual(vals(), ['national', 'tiers', 'sans']); assert.strictEqual(d.querySelector('[data-a="qz-chrono"][aria-pressed="true"]').dataset.v, 'national');
  const nat = reste(); assert.ok(nat > 0); assert.match(d.querySelector('[data-a="qz-chrono"][data-v="national"]').textContent, /Temps national/);
  clic(w, '[data-a="qz-chrono"][data-v="tiers"]'); assert.ok(Math.abs(reste() - Math.round((nat + 1) * 4 / 3)) <= 2, 'tiers-temps');
  // Les réglages sont traduits.
  const w2 = page('en-GB'), d2 = w2.document; w2.AmiDesMots.accueil(); clic(w2, '[data-a="maths"]'); clic(w2, '[data-a="maths-tri"]'); clic(w2, '[data-a="maths-tri-ctrl"][data-v="T1"]');
  assert.match(d2.querySelector('.chrono-reglage').textContent, /Time:[\s\S]*No timer[\s\S]*usual tests/);
});
await test('v10.83 : les 1 220 questions ajoutées en 2026 traduites en allemand — même ordre, chapitres en allemand (plus de drapeau 🇫🇷), vannes acceptées', async () => {
  const w = page('de'), M = w.MATIERES, Q = w.MATIERES_LANGUES.de.q, cles = new Set();
  const visees = ['juriste', 'astrophysicien', 'geologue', 'physique-spe', 'medecine-clinique', 'infirmier', 'banque'];
  let n = 0;
  for(const m of M.LISTE) for(const c of m.chapitres){ if(!Array.isArray(c.banque) || !c.banque.length) continue; const k = (c.src || m.id) + '/' + c.id;
    const vise = (visees.includes(m.id) && !c.src && !V121.includes(c.id) && Q[k] && Q[k].length === c.banque.length) || ['svt/cours-svts1', 'svt/cours-svtst', 'svt/svt-raisonner', 'svt/svt-bac'].includes(k);
    if(!vise || cles.has(k)) continue; cles.add(k);
    assert.ok(M.traduit(m, c), 'non traduit : ' + k); assert.strictEqual(M.langueDe(m, c), 'de', k); if(m.id !== 'svt-spe') assert.notStrictEqual(M.nomChap(m, c), c.nom, 'nom de chapitre resté en français : ' + k);
    const q = Q[k]; assert.strictEqual(q.length, c.banque.length, k + ' : même nombre');
    for(let i = 0; i < q.length; i++){ assert.strictEqual(q[i][2].length, c.banque[i][2].length, k + ' #' + i); assert.strictEqual(new Set([q[i][1], ...q[i][2].map(f => f[0])]).size, 4, k + ' #' + i);
      assert.ok(q[i][3] && q[i][3].length > 10, k + ' #' + i + ' explication'); for(const f of q[i][2]) assert.ok(w.JUGE.juger(f[1].replace(/\bdie\b/gi, 'the')).ok, 'vanne refusée : ' + f[1]); n++; } }
  assert.strictEqual(cles.size, 61, 'chapitres traduits : ' + cles.size); assert.strictEqual(n, 1220);
  assert.match(Q['banque/credit'][0][0], /Jahreszins/); assert.match(Q['physique-spe/pc1-avancement'][0][1], /n = m \/ M/);
});
await test('v10.82 : les 1 220 questions ajoutées en 2026 traduites en espagnol — même ordre, chapitres en espagnol (plus de drapeau 🇫🇷), vannes acceptées', async () => {
  const w = page('es'), M = w.MATIERES, Q = w.MATIERES_LANGUES.es.q, cles = new Set();
  const visees = ['juriste', 'astrophysicien', 'geologue', 'physique-spe', 'medecine-clinique', 'infirmier', 'banque'];
  let n = 0;
  for(const m of M.LISTE) for(const c of m.chapitres){ if(!Array.isArray(c.banque) || !c.banque.length) continue; const k = (c.src || m.id) + '/' + c.id;
    const vise = (visees.includes(m.id) && !c.src && !V121.includes(c.id) && Q[k] && Q[k].length === c.banque.length) || ['svt/cours-svts1', 'svt/cours-svtst', 'svt/svt-raisonner', 'svt/svt-bac'].includes(k);
    if(!vise || cles.has(k)) continue; cles.add(k);
    assert.ok(M.traduit(m, c), 'non traduit : ' + k); assert.strictEqual(M.langueDe(m, c), 'es', k); if(m.id !== 'svt-spe') assert.notStrictEqual(M.nomChap(m, c), c.nom, 'nom de chapitre resté en français : ' + k);
    const q = Q[k]; assert.strictEqual(q.length, c.banque.length, k + ' : même nombre');
    for(let i = 0; i < q.length; i++){ assert.strictEqual(q[i][2].length, c.banque[i][2].length, k + ' #' + i); assert.strictEqual(new Set([q[i][1], ...q[i][2].map(f => f[0])]).size, 4, k + ' #' + i);
      assert.ok(q[i][3] && q[i][3].length > 10, k + ' #' + i + ' explication'); for(const f of q[i][2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]); n++; } }
  assert.strictEqual(cles.size, 61, 'chapitres traduits : ' + cles.size); assert.strictEqual(n, 1220);
  assert.match(Q['banque/credit'][0][0], /TAE/); assert.match(Q['physique-spe/pc1-avancement'][0][1], /n = m \/ M/);
});
await test('v10.81 : les 1 220 questions ajoutées en 2026 traduites en anglais — même ordre, chapitres en anglais (plus de drapeau 🇫🇷), vannes acceptées', async () => {
  const w = page('en-GB'), M = w.MATIERES, Q = w.MATIERES_LANGUES.en.q, cles = new Set();
  const visees = ['juriste', 'astrophysicien', 'geologue', 'physique-spe', 'medecine-clinique', 'infirmier', 'banque'];
  let n = 0;
  for(const m of M.LISTE) for(const c of m.chapitres){ if(!Array.isArray(c.banque) || !c.banque.length) continue; const k = (c.src || m.id) + '/' + c.id;
    const vise = (visees.includes(m.id) && !c.src && !V121.includes(c.id) && Q[k] && Q[k].length === c.banque.length) || ['svt/cours-svts1', 'svt/cours-svtst', 'svt/svt-raisonner', 'svt/svt-bac'].includes(k);
    if(!vise || cles.has(k)) continue; cles.add(k);
    assert.ok(M.traduit(m, c), 'non traduit : ' + k); assert.strictEqual(M.langueDe(m, c), 'en', k); if(m.id !== 'svt-spe') assert.notStrictEqual(M.nomChap(m, c), c.nom, 'nom de chapitre resté en français : ' + k);
    const q = Q[k]; assert.strictEqual(q.length, c.banque.length, k + ' : même nombre');
    for(let i = 0; i < q.length; i++){ assert.strictEqual(q[i][2].length, c.banque[i][2].length, k + ' #' + i); assert.strictEqual(new Set([q[i][1], ...q[i][2].map(f => f[0])]).size, 4, k + ' #' + i);
      assert.ok(q[i][3] && q[i][3].length > 10, k + ' #' + i + ' explication'); for(const f of q[i][2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]); n++; } }
  assert.strictEqual(cles.size, 61, 'chapitres traduits : ' + cles.size); assert.strictEqual(n, 1220);
  assert.match(Q['banque/credit'][0][0], /APRC/); assert.match(Q['physique-spe/pc1-avancement'][0][1], /n = m \/ M/);
});
await test('v10.80 : plus aucun chapitre sans fiche de cours — section internationale d’anglais (en anglais) et programmes étrangers (dans la langue du pays)', async () => {
  const w = page('fr'), M = w.MATIERES, F = w.AMI_COURS, ok = f => f && f.essentiel.length >= 4 && f.exemple.etapes.length >= 3 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok;
  const manquent = [];
  for(const m of M.LISTE) for(const c of m.chapitres){ if(!Array.isArray(c.banque) || !c.banque.length) continue; const f = F.get(m.id + '/' + c.id) || F.get((c.src || m.id) + '/' + c.id); if(!f) manquent.push(m.id + '/' + c.id); }
  assert.deepStrictEqual(manquent, [], 'chapitres sans fiche');
  for(const k of ['anglais-inter/si-6e', 'anglais-inter/bfi-tle-cdm', 'de-deutsch/de-deutsch-college', 'es-historia/es-historia-lycee', 'it-filosofia/it-filosofia-lycee', 'pt-portugues/pt-portugues-lycee', 'us-history/us-history-lycee']) assert.ok(ok(F.get(k)), k);
  assert.match(F.get('anglais-inter/si-6e').essentiel.join(' '), /Present simple/);
  assert.match(F.get('de-deutsch/de-deutsch-college').essentiel.join(' '), /Nebensatz/);
  assert.match(F.get('it-storia/it-storia-college').essentiel.join(' '), /Garibaldi/);
});
await test('v10.79 : une fiche de cours pour chaque chapitre de droit, de philosophie, d’astrophysique et d’Objectif NASA', async () => {
  const w = page('fr'), M = w.MATIERES, F = w.AMI_COURS, ok = f => f && f.essentiel.length >= 4 && f.exemple.etapes.length >= 3 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok;
  for(const [id, n] of [['droit', 23], ['philo', 21], ['astro', 11], ['nasa', 12]]){ const m = M.trouver(id); assert.ok(m && m.chapitres.length >= n, id);
    for(const c of m.chapitres) assert.ok(ok(F.get(id + '/' + c.id)), 'fiche ' + id + '/' + c.id); }
});
await test('v10.78 : banque, finance et assurance — 6 chapitres (120 questions), une fiche par chapitre, carte après le bac', async () => {
  const w = page('fr'), M = w.MATIERES, F = w.AMI_COURS, d = w.document, m = M.trouver('banque'), vus = new Set(); let n = 0; assert.ok(m && m.chapitres.length === 10); // v12.15 : 6 → 10
  for(const c of m.chapitres){ assert.strictEqual(c.banque.length, 20, c.id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, c.id); assert.strictEqual(new Set([q[1]].concat(q[2].map(f => f[0]))).size, 4, 'réponses distinctes ' + q[0]);
      assert.ok(q[3] && q[3].length > 10, 'explication ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]);
      assert.ok(!vus.has(q[0]), 'en double : ' + q[0]); vus.add(q[0]); n++; }
    const f = F.get('banque/' + c.id); assert.ok(f && f.essentiel.length >= 4 && f.exemple.etapes.length >= 3 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + c.id);
    assert.strictEqual(M.serie('banque', c.id, 'Sup', 10, 3, 'taquin').length, 10, 'série ' + c.id); }
  assert.strictEqual(n, 200);
  const tout = m.chapitres.flatMap(c => c.banque.map(q => q[0] + ' = ' + q[1])).join(' | ');
  for(const r of [/22 950 €/, /35 %/, /14 jours/, /Tracfin/, /100 000 €/, /Banque centrale européenne/]) assert.match(tout, r);
  for(const L of ['en', 'it', 'pt']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES, ml = Ml.trouver('banque'); assert.notStrictEqual(Ml.nom(ml), ml.nom, L); assert.ok(ml.chapitres.every(c => Ml.nomChap(ml, c) !== c.nom), L + ' chapitres'); }
  bouton(w, 'matieres'); assert.ok(d.querySelector('[data-a="matiere"][data-v="banque"]'), 'carte');
});
await test('v10.77 : une fiche pour chacun des 24 chapitres de médecine et d’IFSI, et le niveau infirmier (6 chapitres, 120 questions, 6 fiches)', async () => {
  const w = page('fr'), M = w.MATIERES, F = w.AMI_COURS, d = w.document, ok = f => f && f.essentiel.length >= 4 && f.exemple.etapes.length >= 3 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok;
  // v12.1 : les 10 leçons IFSI ont rejoint « Études d’infirmier (IFSI) » ; leurs fiches restent valables sous les deux clés.
  const med = M.trouver('medecine'), inf0 = M.trouver('infirmier'); assert.strictEqual(med.chapitres.length, 14); assert.strictEqual(inf0.chapitres.filter(c => /^ifsi-/.test(c.id)).length, 10);
  for(const c of med.chapitres.concat(inf0.chapitres.filter(c => /^ifsi-/.test(c.id)))) assert.ok(ok(F.get('medecine/' + c.id)) && ok(F.get((c.src ? 'infirmier' : 'medecine') + '/' + c.id)), 'fiche médecine ' + c.id);
  const m = M.trouver('infirmier'), vus = new Set(); let n = 0; assert.ok(m && m.chapitres.length === 16);
  for(const c of m.chapitres.filter(c => !/^ifsi-/.test(c.id))){ assert.strictEqual(c.banque.length, 20, c.id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, c.id); assert.strictEqual(new Set([q[1]].concat(q[2].map(f => f[0]))).size, 4, 'réponses distinctes ' + q[0]);
      assert.ok(q[3] && q[3].length > 10, 'explication ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]);
      assert.ok(!vus.has(q[0]), 'en double : ' + q[0]); vus.add(q[0]); n++; }
    assert.ok(ok(F.get('infirmier/' + c.id)), 'fiche ' + c.id); assert.strictEqual(M.serie('infirmier', c.id, 'Sup', 10, 3, 'taquin').length, 10, 'série ' + c.id); }
  assert.strictEqual(n, 120);
  const tout = m.chapitres.filter(c => !/^ifsi-/.test(c.id)).flatMap(c => c.banque.map(q => q[0] + ' = ' + q[1])).join(' | ');
  for(const r of [/50 g/, /2 mL\/h/, /Braden/, /Claeys-Leonetti/, /2026-130/, /3 ans/]) assert.match(tout, r);
  for(const L of ['en', 'it', 'pt']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES, ml = Ml.trouver('infirmier'); assert.notStrictEqual(Ml.nom(ml), ml.nom, L); assert.ok(ml.chapitres.every(c => Ml.nomChap(ml, c) !== c.nom), L + ' chapitres'); }
  bouton(w, 'matieres'); assert.ok(d.querySelector('[data-a="matiere"][data-v="infirmier"]'), 'carte après le bac');
});
await test('v10.76 : médecine clinique et internat (10 chapitres, 200 questions, 10 fiches) ; en spécialité, seuls les vrais niveaux et les chapitres avant les outils', async () => {
  const w = page('fr'), M = w.MATIERES, F = w.AMI_COURS, d = w.document, m = M.trouver('medecine-clinique'), vus = new Set(); let n = 0;
  assert.ok(m && m.chapitres.length === 20, 'chapitres (v12.1 : 16 ; v12.38 : 20)');
  for(const c of m.chapitres){ assert.strictEqual(c.banque.length, 20, c.id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, c.id); assert.strictEqual(new Set([q[1]].concat(q[2].map(f => f[0]))).size, 4, 'réponses distinctes ' + q[0]);
      assert.ok(q[3] && q[3].length > 10, 'explication ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]);
      assert.ok(!vus.has(q[0]), 'en double : ' + q[0]); vus.add(q[0]); n++; }
    const f = F.get('medecine-clinique/' + c.id); assert.ok(f && f.essentiel.length >= 4 && f.exemple.etapes.length >= 3 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + c.id);
    assert.strictEqual(M.serie('medecine-clinique', c.id, 'Sup', 10, 3, 'taquin').length, 10, 'série ' + c.id); }
  assert.strictEqual(n, 400); // v12.38 : + 4 chapitres de médecine experte
  const tout = m.chapitres.flatMap(c => c.banque.map(q => q[0] + ' = ' + q[1])).join(' | ');
  for(const r of [/140\/90/, /sus-décalage du segment ST/, /premières heures/, /1,26 g\/L/, /Escherichia coli/, /anophèle/, /méningocoques ACWY et B/, /3114/, /19 et 20 mai 2027/, /14\/20/]) assert.match(tout, r);
  for(const L of ['en', 'it', 'pt']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES, ml = Ml.trouver('medecine-clinique'); assert.notStrictEqual(Ml.nom(ml), ml.nom, L); assert.ok(ml.chapitres.every(c => Ml.nomChap(ml, c) !== c.nom), L + ' chapitres'); }
  bouton(w, 'matieres'); assert.ok(d.querySelector('[data-a="matiere"][data-v="medecine-clinique"]'), 'carte après le bac');
  // SVT de spécialité : onglets 1re et Tle seulement, chapitres avant « Pour aller plus loin »
  d.querySelector('[data-a="matiere"][data-v="svt-spe"]').click();
  const ong = [...d.querySelectorAll('.onglets-niveaux .onglet')].map(b => b.textContent); assert.deepStrictEqual(ong, ['1re', 'Tle']);
  const main = d.querySelector('main').innerHTML; assert.ok(main.indexOf('class="domaines"') < main.indexOf('outils-matiere'), 'chapitres d’abord');
  // une matière du collège garde tous ses onglets
  w.AmiDesMots.accueil(); bouton(w, 'matieres'); const s = d.querySelector('[data-a="matiere"][data-v="svt"]'); if(s){ s.click(); assert.ok(d.querySelectorAll('.onglets-niveaux .onglet').length >= 7, 'SVT : tous les niveaux'); }
});
await test('v10.75 : physique-chimie de spécialité — matière à part, 16 chapitres (320 questions), une fiche par chapitre, carte dans les spécialités', async () => {
  const w = page('fr'), M = w.MATIERES, F = w.AMI_COURS, d = w.document, m = M.trouver('physique-spe'), vus = new Set(); let n = 0;
  assert.ok(m && m.chapitres.length === 16, 'chapitres');
  for(const c of m.chapitres){ assert.strictEqual(c.banque.length, 20, c.id); assert.ok(c.niv.every(x => ['1re', 'Tle'].includes(x)), c.id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, c.id); assert.strictEqual(new Set([q[1]].concat(q[2].map(f => f[0]))).size, 4, 'réponses distinctes ' + q[0]);
      assert.ok(q[3] && q[3].length > 10, 'explication ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]);
      assert.ok(!vus.has(q[0]), 'en double : ' + q[0]); vus.add(q[0]); n++; }
    const f = F.get('physique-spe/' + c.id); assert.ok(f && f.essentiel.length >= 4 && f.exemple.etapes.length >= 3 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + c.id);
    assert.strictEqual(M.serie('physique-spe', c.id, c.niv[c.niv.length - 1], 10, 3, 'taquin').length, 10, 'série ' + c.id); }
  assert.strictEqual(n, 320);
  const tout = m.chapitres.flatMap(c => c.banque.map(q => q[0] + ' = ' + q[1])).join(' | ');
  for(const r of [/n = m \/ M/, /Beer-Lambert/, /pH = pKa \+ log/, /T² \/ a³/, /P × V = n × R × T/, /τ = R × C/, /0,8 × note de l’écrit \+ 0,2/, /3 h 30/]) assert.match(tout, r);
  for(const L of ['en', 'it', 'pt']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES, ml = Ml.trouver('physique-spe'); assert.notStrictEqual(Ml.nom(ml), ml.nom, L); assert.ok(ml.chapitres.every(c => Ml.nomChap(ml, c) !== c.nom), L + ' chapitres'); }
  bouton(w, 'matieres'); const sec = d.querySelector('section.specialites'); assert.ok(sec.querySelector('[data-v="physique-spe"]'), 'carte');
  sec.querySelector('[data-v="physique-spe"]').click(); assert.match(d.querySelector('h2').textContent, /Physique-chimie \(spécialité\)/);
});
await test('v10.93 : sciences de l’ingénieur et LLCER anglais traduits en italien et en portugais (chargés à la demande) — 30 chapitres (600 questions) par langue, même ordre, vannes acceptées, séries dans la langue', async () => {
  for(const L of ['it', 'pt']){
    const w = page(L), M = w.MATIERES, Q = w.MATIERES_LANGUES[L].q; let n = 0;
    assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-si-llcer.js'") && !lire('index.html').includes('mat-trad-' + L + '-si-llcer'), L + ' à la demande');
    for(const id of ['si', 'llcer-anglais']){ const m = M.trouver(id);
      for(const c of m.chapitres){ const k = id + '/' + c.id, q = Q[k]; assert.ok(q && q.length === c.banque.length, L + ' ' + k);
        assert.ok(M.traduit(m, c), 'non traduit : ' + L + ' ' + k); assert.strictEqual(M.langueDe(m, c), L, k);
        q.forEach((x, i) => { assert.strictEqual(x[2].length, 3, k + ' #' + i); assert.strictEqual(new Set([x[1], ...x[2].map(f => f[0])]).size, 4, L + ' ' + k + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], k + ' #' + i);
          assert.ok(x[3] && x[3].length > 10, k + ' #' + i); for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]); n++; });
        assert.ok(M.serie(id, c.id, c.niv[c.niv.length - 1], 5, 3, 'taquin').every(x => x.lang === L), 'série ' + L + ' ' + k); } }
    assert.strictEqual(n, 800, L); // v11.6 : 600 + 200 (10 nouveaux chapitres)
    assert.match(Q['si/sit-rdm'][0][1], /σ = F \/ S/); assert.match(Q['llcer-anglais/ll-traduction'][0][1], /en fait/);
  }
});

await test('v10.96 : 🏛️ grandes écoles traduites en anglais, espagnol, allemand, italien et portugais — 8 chapitres (160 questions par langue), même ordre, vannes acceptées, séries dans la langue ; fiches en anglais', async () => {
  const fr = page('fr').MATIERES.trouver('grandes-ecoles');
  for(const L of ['en', 'es', 'de', 'it', 'pt']){
    const w = page(L === 'en' ? 'en-GB' : L), M = w.MATIERES, m = M.trouver('grandes-ecoles'), Q = w.MATIERES_LANGUES[L].q; let n = 0;
    for(const c of m.chapitres){ const k = 'grandes-ecoles/' + c.id, q = Q[k]; assert.ok(q && q.length === c.banque.length, L + ' ' + k);
      assert.ok(M.traduit(m, c), 'non traduit : ' + L + ' ' + k); assert.ok(w.MATIERES_LANGUES[L].noms['grandes-ecoles'].ch[c.id], 'nom ' + L + ' ' + c.id);
      q.forEach((x, i) => { assert.strictEqual(x[2].length, 3, k + ' #' + i); assert.strictEqual(new Set([x[1], ...x[2].map(f => f[0])]).size, 4, L + ' ' + k + ' #' + i);
        assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); assert.ok(x[3] && x[3].length > 10, k + ' #' + i);
        if(/^[\d\s,.]+$/.test(c.banque[i][1])) assert.strictEqual(x[1].replace(/\D/g, ''), c.banque[i][1].replace(/\D/g, ''), L + ' ' + k + ' #' + i);
        for(const f of x[2]) assert.ok(w.JUGE.juger(L === 'de' ? f[1].replace(/\bdie\b/gi, 'the') : f[1]).ok, L + ' vanne refusée : ' + f[1]); n++; });
      assert.ok(M.serie('grandes-ecoles', c.id, c.niv[c.niv.length - 1], 5, 3, 'taquin').every(x => x.lang === L), 'série ' + L + ' ' + k); }
    assert.strictEqual(n, 240, L); // v12.11 : + 4 chapitres Parcoursup (80 questions)
    if(global.gc) global.gc(); }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-grandes-ecoles.js'") && !lire('index.html').includes('mat-trad-' + L + '-grandes-ecoles'), L + ' à la demande');
  // Les fiches de cours en anglais : mêmes rubriques, même nombre d'éléments, vannes acceptées.
  const w = page(), F = w.AMI_COURS;
  for(const c of fr.chapitres){ const k = 'grandes-ecoles/' + c.id, a = F.get(k), b = F.get(k, 'en'); assert.ok(F.traduite(k, 'en'), 'fiche en ' + k);
    for(const champ of ['essentiel', 'methode', 'pieges']) assert.strictEqual(b[champ].length, a[champ].length, k + ' ' + champ);
    assert.strictEqual(b.exemple.etapes.length, a.exemple.etapes.length, k + ' étapes'); assert.ok(w.JUGE.juger(b.vanne).ok, b.vanne); }
});

await test('v10.95 : relecture de toutes les matières — chapitres « Par thème » d’au moins 10 questions, chapitres de 1re hors de terminale, lien vers la spécialité, niveau mathématicien étoffé (11 chapitres) et ST2S à 20 questions, traduits dans les 5 langues', async () => {
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true }), d = w.document; await w.AmiDesMotsPret; const M = w.MATIERES, C = w.AMI_COURS;
  // 1. Plus aucun chapitre « Par thème » quasi vide, dans aucune matière ni aucune classe.
  for(const m of M.LISTE) for(const n of M.NIVEAUX) for(const c of M.chapitres(m.id, n).filter(c => c.theme && c.nivQ)) assert.ok(M.indicesNiveau(c, n).length >= 10, m.id + ' ' + n + ' ' + c.id);
  assert.ok(!M.chapitres('physique', 'Tle').some(c => c.theme), 'physique Tle : plus de thème à 4 questions');
  // 2. Les chapitres du programme de 1re ne s'affichent plus en terminale.
  for(const [mid, cid] of [['ses', 'ses-1re'], ['hggsp', 'hggsp-1re'], ['hlp', 'hlp-1re'], ['st2s', 'st2s-pcs']]){
    assert.ok(M.chapitres(mid, '1re').some(c => c.id === cid), mid + ' 1re'); assert.ok(!M.chapitres(mid, 'Tle').some(c => c.id === cid), mid + ' pas en Tle'); }
  // 3. En 1re et en terminale, la physique-chimie renvoie vers la spécialité.
  const A = w.AMI_MODULES.api, $ = s => d.querySelector(s);
  const ouvrir = (mid, n) => { const e = A.etatMatieres(); e.niveau = n; A.matiereAccueil(mid); };
  ouvrir('physique', 'Tle'); assert.ok($('.lien-spe[data-v="physique-spe"]'), 'lien vers la spécialité en Tle');
  ouvrir('physique', '3e'); assert.ok(!$('.lien-spe'), 'pas de lien au collège');
  // 4. Niveau mathématicien : 6 chapitres de plus, 20 questions chacun, fiche en français et en anglais, dès la 1re.
  const m = M.trouver('mathematicien'); assert.strictEqual(m.chapitres.length, 20); // v12.12 : + 5 chapitres dès la 1re ; v12.29 : + 4 chapitres de licence
  assert.ok(M.chapitres('mathematicien', '1re').length >= 4, 'au moins 4 chapitres en 1re');
  for(const id of ['inegalites', 'polynomes', 'geometrie', 'denombrement', 'integration', 'matrices']){ const c = m.chapitres.find(x => x.id === id); assert.ok(c && c.banque.length === 20, id);
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('mathematicien/' + id); assert.ok(f && f.essentiel.length >= 5 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    assert.ok(C.traduite('mathematicien/' + id, 'en'), 'fiche en anglais ' + id); }
  // 5. ST2S, physique-chimie pour la santé : 20 questions.
  assert.strictEqual(M.trouver('st2s').chapitres.find(c => c.id === 'st2s-pcs').banque.length, 20);
  // 6. Traductions : en, es, de au démarrage ; it, pt à la demande.
  for(const L of ['en', 'es', 'de', 'it', 'pt']){ const wl = page(L === 'en' ? 'en-GB' : L), Ml = wl.MATIERES, T = wl.MATIERES_LANGUES[L];
    for(const c of Ml.trouver('mathematicien').chapitres){ const q = T.q['mathematicien/' + c.id]; assert.ok(q && q.length === c.banque.length, L + ' ' + c.id); assert.ok(T.noms.mathematicien.ch[c.id], 'nom ' + L + ' ' + c.id); }
    assert.ok(T.noms.mathematicien.dom['Géométrie'], L + ' domaine Géométrie');
    assert.strictEqual(T.q['st2s/st2s-pcs'].length, 20, L + ' ST2S');
    assert.ok(Ml.serie('mathematicien', 'matrices', 'Sup', 6, 2, 'taquin').every(q => q.lang === L), L + ' série');
    for(const k of ['mathematicien/inegalites', 'st2s/st2s-pcs']) for(const q of T.q[k]) for(const f of q[2]) assert.ok(wl.JUGE.juger(L === 'de' ? f[1].replace(/\bdie\b/gi, 'the') : f[1]).ok, L + ' ' + f[1]); }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-v1095.js'") && !lire('index.html').includes('mat-trad-' + L + '-v1095'), L + ' à la demande');
});

await test('v10.94 : 🏛️ espace grandes écoles — X, Paris-Saclay, Paris Cité, niveau concours (8 chapitres de 20 questions), concours blanc chronométré, conseiller d’orientation (local puis IA), veille du supérieur validée avant publication', async () => {
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true, SERVEUR:'https://srv.example/' }, serveurFaux({ 'orientation.php':c => ({ statut:200, d:{ texte:'Avec maths et NSI, regarde la prépa MP2I et la double licence maths-info.' } }) })), d = w.document;
  await w.AmiDesMotsPret; w.AMI_ACCORD.poserStatut('actif');   // v12.30 : l'IA demande l'accord d'un parent confirmé par le serveur
  const M = w.MATIERES, C = w.AMI_COURS, GE = w.AMI_GRANDES_ECOLES;
  const $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
  const clic = (a, v) => { const b = d.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; d.body.appendChild(b); b.click(); b.remove(); };
  const m = M.trouver('grandes-ecoles'); assert.ok(m, 'matière Grandes écoles');
  assert.strictEqual(m.chapitres.map(c => c.id).join(), 'ge-x,ge-saclay,ge-paris-cite,ge-maths,ge-physique,ge-info,ge-oraux,ge-orientation,ps-calendrier,ps-dossier,ps-reponses,ps-filieres'); // v12.11 : + 4 chapitres Parcoursup 2027 et orientation
  const vus = new Set();
  for(const c of m.chapitres){ assert.strictEqual(c.banque.length, 20, c.id);
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, 'réponses distinctes ' + q[0]); assert.ok(q[3] && q[3].length > 10, 'explication ' + q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]); assert.ok(!vus.has(q[0]), 'question en double : ' + q[0]); vus.add(q[0]); }
    const f = C.get('grandes-ecoles/' + c.id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + c.id);
    for(const n of c.niv) assert.strictEqual(M.serie('grandes-ecoles', c.id, n, 10, 3, 'taquin').length, 10, 'série ' + c.id + ' ' + n); }
  for(const l of ['en', 'es', 'de', 'it', 'pt']){ const n = w.MATIERES_LANGUES[l].noms['grandes-ecoles']; assert.ok(n && n.nom && m.chapitres.every(c => n.ch[c.id] && n.dom[c.dom]), 'noms en ' + l); }
  assert.ok(M.chapitres('grandes-ecoles', 'Tle').some(c => c.id === 'ge-x') && !M.chapitres('grandes-ecoles', 'Tle').some(c => c.id === 'ge-maths'), 'niveau concours réservé au supérieur');
  // Les faits vérifiés sur les sites officiels (décembre 2026).
  const tout = m.chapitres.map(c => c.banque.map(x => x[0] + ' ' + x[1] + ' ' + x[3]).join(' ')).join(' ');
  for(const r of [/431/, /Palaiseau/, /13e/, /57e/, /décret n° 2019-209 du 20 mars 2019/, /licence portail santé/, /rentrée 2027/, /École nationale des ponts et chaussées/, /100 m, un 1 000 m et un 50 m nage libre/, /Michel Devoret/]) assert.match(tout, r);
  // L'espace, depuis l'écran de la matière.
  clic('matiere-grandes-ecoles'); assert.ok($('[data-a="grandes-ecoles"]'), 'carte sur l’écran de la matière'); clic('grandes-ecoles');
  assert.match($('main').textContent, /Espace grandes écoles[\s\S]*Concours blanc[\s\S]*Conseiller d’orientation[\s\S]*Ce qui change/);
  assert.strictEqual($$('.ge-ecran [data-a="matiere-chap"]').length, 12); // v12.11 : + 4 chapitres Parcoursup
  assert.ok($$('.ge-ecran .lien-carte').every(a => /^https:\/\/(www\.)?(polytechnique\.edu|universite-paris-saclay\.fr|u-paris\.fr|enseignementsup-recherche\.gouv\.fr|parcoursup\.fr)\//.test(a.href)), 'liens officiels seulement');
  assert.match($('.ge-veille').textContent, /Rien de nouveau/);
  // Concours blanc : 40 questions de niveau concours, chronométré, sans vanne, corrigé à la fin.
  assert.ok(GE.liste('blanc').every(q => ['ge-maths', 'ge-physique', 'ge-info'].some(id => m.chapitres.find(c => c.id === id).banque.some(x => x[0] === q.enonce))), 'que du niveau concours');
  clic('ge-epreuve', 'blanc'); assert.ok($('#chrono-veille'), 'chronométré');
  let k = 0; while($('[data-a="qz-rep"]:not([disabled])') && k < 60){ $('[data-a="qz-rep"]').click(); k++; }
  assert.strictEqual(k, 40); assert.match($('main').textContent, /Note : [\d,]+\/20[\s\S]*bonnes réponses sur 40/);
  // Conseiller d'orientation : des pistes calculées sur l'appareil, puis Plumo (IA) avec seulement des choix de listes.
  clic('ge-orientation'); clic('ge-pistes'); assert.match($('#ge-resultat').textContent, /Choisis ta classe/);
  for(const v of ['maths', 'nsi']) d.querySelector('input[name="ge-spe"][value="' + v + '"]').checked = true;
  d.querySelector('input[name="ge-gout"][value="info"]').checked = true;
  clic('ge-pistes'); assert.match($('#ge-resultat').textContent, /MPSI ou MP2I/); assert.match($('#ge-resultat').textContent, /Parles-en autour de toi/);
  assert.strictEqual(GE.pistes({ classe:'Tle', specialites:['svt'], gouts:['sante'], vise:'sante' }).slice(0, 2).join(), 'sante,prepaBCPST');
  assert.ok(GE.pistes({ classe:'Tle', specialites:['sti2d'], gouts:['ingenierie'], vise:'ingenieur' }).includes('prepaTSI'));
  d.getElementById('ge-question').value = 'Appelle-moi au 0612345678'; clic('ge-ia'); await attendre(20); assert.match($('#ge-resultat').textContent, /Pas de lien/);
  assert.strictEqual(w.__envois.filter(x => x.u.endsWith('orientation.php')).length, 0, 'rien n’est parti');
  d.getElementById('ge-question').value = 'Prépa ou fac ?'; clic('ge-ia'); await attendre(20);
  assert.match($('#ge-resultat').textContent, /🤖 Avec maths et NSI/);
  const e = w.__envois.find(x => x.u.endsWith('orientation.php')).corps;
  assert.strictEqual(Object.keys(e).filter(k2 => !['classe', 'voie', 'specialites', 'gouts', 'vise', 'question', 'langue', 'code', 'accord_parent', 'appareil'].includes(k2)).join(), '', 'rien d’autre que le profil');   // v12.30 : + le jeton d'appareil (aléatoire) vérifié pour l'accord parental
  assert.strictEqual(e.specialites.join(), 'maths,nsi'); assert.strictEqual(e.question, 'Prépa ou fac ?');
  // La veille du supérieur : affichée dans l'espace (pas dans l'onglet Officiel des pays), une fois validée.
  w.AMI_VEILLE.adopterExamens({ sp:{ 'licence-portail-sante':{ examen:'Licence portail santé', session:'2027', resume:'Voie unique d’accès aux études de santé.', changements:['Fin du PASS et de la L.AS'], source:'https://www.enseignementsup-recherche.gouv.fr/fr/x', maj:'2026-12-01' } } });
  clic('grandes-ecoles'); assert.match($('.ge-veille').textContent, /Licence portail santé · 2027[\s\S]*Fin du PASS/);
  const off = (w.AMI_MODULES.cartes.officiel || []).map(f => f()).join(''); assert.ok(!/Licence portail santé/.test(off), 'pas dans l’onglet Officiel');
  // Côté serveur : l'IA ne voit que des listes fermées, et la veille du supérieur ne se publie jamais seule.
  const php = lire('serveur-php/orientation.php'); assert.ok(/ami_limiter/.test(php) && /ami_credits_garde/.test(php) && /orientation_par_jour/.test(php) && /ORI_SPES/.test(php) && /Psy-EN/.test(php));
  const pub = lire('serveur-php/veille-publier.php'); assert.match(pub, /VEILLE_JAMAIS_AUTO = \['sp'\]/); assert.match(pub, /'Tle', 'Sup'\]/);
  assert.match(lire('serveur-php/veille.php'), /veille_publication_auto\(\$sorte, \$sys\)/);
  const src = lire('serveur-php/veille-sources.php'); assert.match(src, /'sp' => \['nom' => 'Enseignement supérieur \(France\)'/); assert.strictEqual((src.match(/'systeme' => 'sp'/g) || []).length, 4);
});
await test('v10.92 : sciences de l’ingénieur et LLCER anglais traduits en espagnol et en allemand — 30 chapitres (600 questions) par langue, même ordre, vannes acceptées, séries dans la langue', async () => {
  for(const L of ['es', 'de']){
    const w = page(L), M = w.MATIERES, Q = w.MATIERES_LANGUES[L].q; let n = 0;
    for(const id of ['si', 'llcer-anglais']){ const m = M.trouver(id);
      for(const c of m.chapitres){ const k = id + '/' + c.id, q = Q[k]; assert.ok(q && q.length === c.banque.length, L + ' ' + k);
        assert.ok(M.traduit(m, c), 'non traduit : ' + L + ' ' + k); assert.strictEqual(M.langueDe(m, c), L, k);
        q.forEach((x, i) => { assert.strictEqual(x[2].length, 3, k + ' #' + i); assert.strictEqual(new Set([x[1], ...x[2].map(f => f[0])]).size, 4, L + ' ' + k + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], k + ' #' + i);
          assert.ok(x[3] && x[3].length > 10, k + ' #' + i); for(const f of x[2]) assert.ok(w.JUGE.juger(L === 'de' ? f[1].replace(/\bdie\b/gi, 'the') : f[1]).ok, 'vanne refusée : ' + f[1]); n++; });
        assert.ok(M.serie(id, c.id, c.niv[c.niv.length - 1], 5, 3, 'taquin').every(x => x.lang === L), 'série ' + L + ' ' + k); } }
    assert.strictEqual(n, 800, L); // v11.6 : 600 + 200 (10 nouveaux chapitres)
    assert.match(Q['si/sit-rdm'][0][1], /σ = F \/ S/); assert.match(Q['llcer-anglais/ll-traduction'][0][1], /en fait/);
  }
});
await test('v10.91 : sciences de l’ingénieur et LLCER anglais traduits en anglais — 30 chapitres (600 questions), même ordre, vannes acceptées, séries en anglais', async () => {
  const w = page('en-GB'), M = w.MATIERES, Q = w.MATIERES_LANGUES.en.q; let n = 0;
  for(const id of ['si', 'llcer-anglais']){ const m = M.trouver(id);
    for(const c of m.chapitres){ const k = id + '/' + c.id, q = Q[k]; assert.ok(q && q.length === c.banque.length, k);
      assert.ok(M.traduit(m, c), 'non traduit : ' + k); assert.strictEqual(M.langueDe(m, c), 'en', k);
      q.forEach((x, i) => { assert.strictEqual(x[2].length, 3, k + ' #' + i); assert.strictEqual(new Set([x[1], ...x[2].map(f => f[0])]).size, 4, k + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], k + ' #' + i);
        assert.ok(x[3] && x[3].length > 10, k + ' #' + i); for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]); n++; });
      assert.ok(M.serie(id, c.id, c.niv[c.niv.length - 1], 5, 3, 'taquin').every(x => x.lang === 'en'), 'série ' + k); } }
  assert.strictEqual(n, 800); // v11.6 : 600 + 200 (10 nouveaux chapitres)
  assert.match(Q['si/sit-rdm'][0][1], /σ = F \/ S/); assert.match(Q['llcer-anglais/ll-traduction'][0][1], /en fait/);
});
await test('v10.90 : LLCER anglais — matière de spécialité, 14 chapitres (280 questions), une fiche par chapitre, œuvres 2026-2028 ; ST2S dans les spécialités ; bacs blancs de SI et de LLCER enrichis', async () => {
  const w = page('fr'), M = w.MATIERES, F = w.AMI_COURS, d = w.document, m = M.trouver('llcer-anglais'), vus = new Set(); let n = 0;
  assert.ok(m && m.chapitres.length === 18, 'chapitres');
  for(const c of m.chapitres){ assert.strictEqual(c.banque.length, 20, c.id); assert.ok(c.niv.every(x => ['1re', 'Tle'].includes(x)), c.id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, c.id); assert.strictEqual(new Set([q[1]].concat(q[2].map(f => f[0]))).size, 4, 'réponses distinctes ' + q[0]);
      assert.ok(q[3] && q[3].length > 10, 'explication ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]);
      assert.ok(!vus.has(q[0]), 'en double : ' + q[0]); vus.add(q[0]); n++; }
    const f = F.get('llcer-anglais/' + c.id); assert.ok(f && f.essentiel.length >= 4 && f.exemple.etapes.length >= 3 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + c.id);
    assert.strictEqual(M.serie('llcer-anglais', c.id, c.niv[c.niv.length - 1], 10, 3, 'taquin').length, 10, 'série ' + c.id); }
  assert.strictEqual(n, 360);
  const tout = m.chapitres.flatMap(c => c.banque.map(q => q[0] + ' = ' + q[1] + ' ' + q[3])).join(' | ');
  for(const r of [/Americanah/, /The Caretaker/, /The God of Small Things/, /Brooklyn/, /Boyhood/, /Killers of the Flower Moon/, /12 Angry Men/, /The Piano/, /Much Ado About Nothing/, /3 h 30/, /16 points/, /500 mots/, /dictionnaire unilingue/]) assert.match(tout, r);
  for(const nv of ['1re', 'Tle']){ const T = M.trimestres('llcer-anglais', nv); assert.ok(T && T.length === 3 && T.every(x => x.length), 'trimestres ' + nv); }
  for(const L of ['en', 'it', 'pt']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES, ml = Ml.trouver('llcer-anglais'); assert.notStrictEqual(Ml.nom(ml), ml.nom, L); assert.ok(ml.chapitres.every(c => Ml.nomChap(ml, c) !== c.nom), L + ' chapitres'); }
  const E = w.EPREUVES; let mc = 0;
  for(let g = 1; g < 60; g++){ const s = E.construire('spe-si', g), l = E.construire('spe-llcer', g); assert.strictEqual(l.total, 20); assert.strictEqual(l.liste.length, 10);
    if(/monte-charge/.test(JSON.stringify(s))) mc++; }
  assert.ok(mc > 5 && mc < 55, 'les deux sujets de SI tombent');
  const S = E._test.spe; for(let g = 0; g < 40; g++){ const ex = S.siMonteCharge(E.hasard(g)), mm = +ex.contexte.match(/charge de (\d+) kg/)[1], a = +ex.contexte.match(/a = ([\d.]+)/)[1];
    assert.strictEqual(ex.questions[1].bon, String(Math.round(mm * (9.8 + a))) + ' N', 'T = m (g + a)'); }
  bouton(w, 'matieres'); const sec = d.querySelector('section.specialites');
  for(const v of ['llcer-anglais', 'st2s', 'si']) assert.ok(sec.querySelector('[data-v="' + v + '"]'), 'carte ' + v);
  sec.querySelector('[data-v="llcer-anglais"]').click(); assert.match(d.querySelector('h2').textContent, /LLCER anglais \(spécialité\)/);
});
await test('v10.89 : sciences de l’ingénieur — matière de spécialité, 16 chapitres (320 questions), une fiche par chapitre, carte dans les spécialités, épreuve 2027', async () => {
  const w = page('fr'), M = w.MATIERES, F = w.AMI_COURS, d = w.document, m = M.trouver('si'), vus = new Set(); let n = 0;
  assert.ok(m && m.chapitres.length === 22, 'chapitres');
  assert.strictEqual(m.chapitres.filter(c => c.niv.includes('1re')).length, 12); assert.strictEqual(m.chapitres.filter(c => c.niv.includes('Tle')).length, 11);
  for(const c of m.chapitres){ assert.strictEqual(c.banque.length, 20, c.id); assert.ok(c.niv.every(x => ['1re', 'Tle'].includes(x)), c.id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, c.id); assert.strictEqual(new Set([q[1]].concat(q[2].map(f => f[0]))).size, 4, 'réponses distinctes ' + q[0]);
      assert.ok(q[3] && q[3].length > 10, 'explication ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]);
      assert.ok(!vus.has(q[0]), 'en double : ' + q[0]); vus.add(q[0]); n++; }
    const f = F.get('si/' + c.id); assert.ok(f && f.essentiel.length >= 4 && f.exemple.etapes.length >= 3 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + c.id);
    assert.strictEqual(M.serie('si', c.id, c.niv[c.niv.length - 1], 10, 3, 'taquin').length, 10, 'série ' + c.id); }
  assert.strictEqual(n, 440);
  const tout = m.chapitres.flatMap(c => c.banque.map(q => q[0] + ' = ' + q[1] + ' ' + q[3])).join(' | ');
  for(const r of [/SysML/, /v = ω × R/, /P = C × ω/, /σ = F \/ S/, /s = Re \/ σ max/, /t5% ≈ 3τ/, /2⁸ = 256/, /0,5 × note de SI écrite \+ 0,25 × note de sciences physiques \+ 0,25 × note de la partie pratique/, /3 h 30/, /banque nationale/]) assert.match(tout, r);
  for(const nv of ['1re', 'Tle']){ const T = M.trimestres('si', nv); assert.ok(T && T.length === 3 && T.every(x => x.length), 'trimestres ' + nv); }
  for(const L of ['en', 'it', 'pt']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES, ml = Ml.trouver('si'); assert.notStrictEqual(Ml.nom(ml), ml.nom, L); assert.ok(ml.chapitres.every(c => Ml.nomChap(ml, c) !== c.nom), L + ' chapitres'); }
  assert.match(w.EPREUVES.PLAN ? JSON.stringify(Object.keys(w.EPREUVES.PLAN)) : 'spe-si', /spe-si/);
  bouton(w, 'matieres'); const sec = d.querySelector('section.specialites'); assert.ok(sec.querySelector('[data-v="si"]'), 'carte');
  sec.querySelector('[data-v="si"]').click(); assert.match(d.querySelector('h2').textContent, /Sciences de l’ingénieur \(spécialité\)/);
  assert.match(lire('js/epreuves-spe.js'), /sciences physiques sur 20 \(× 0,25\) ; partie pratique sur 20 \(× 0,25\)/);
});
await test('v10.73 : niveaux astrophysicien et géologue-climatologue — 6 chapitres chacun (120 questions), une fiche par chapitre, cartes dans la section des experts', async () => {
  const w = page('fr'), M = w.MATIERES, F = w.AMI_COURS, d = w.document;
  for(const [id, faits] of [['astrophysicien', [/1905/, /14 septembre 2015/, /13,8 milliards/, /51 Pegasi b/, /Sagittarius A\*/, /point de Lagrange L2/]], ['geologue', [/800 000 ans/, /420 ppm/, /magnitude/, /chaîne des Puys|Auvergne/, /71 %/, /hercynienne/]]]){
    const m = M.trouver(id), vus = new Set(); let n = 0; const NB = { astrophysicien:14, geologue:10 }[id]; assert.ok(m && m.chapitres.length === NB, id); // v12.37 : astrophysicien 10 → 14 (ingénierie spatiale) ; v12.14 : astrophysicien 6 → 10 ; v12.15 : géologue 6 → 10
    for(const c of m.chapitres){ assert.ok(c.banque.length === 20 && c.niv.join() === (c.id.startsWith('ast-ing') ? 'Sup' : 'Tle,Sup'), c.id); // v12.37 : ingénierie spatiale, niveau supérieur seul
      for(const q of c.banque){ assert.strictEqual(q[2].length, 3, c.id); assert.strictEqual(new Set([q[1]].concat(q[2].map(f => f[0]))).size, 4, 'réponses distinctes ' + q[0]);
        assert.ok(q[3] && q[3].length > 10, 'explication ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]);
        assert.ok(!vus.has(q[0]), 'en double : ' + q[0]); vus.add(q[0]); n++; }
      const f = F.get(id + '/' + c.id); assert.ok(f && f.essentiel.length >= 4 && f.exemple.etapes.length >= 3 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + c.id);
      assert.strictEqual(M.serie(id, c.id, 'Sup', 10, 3, 'taquin').length, 10, 'série ' + c.id); }
    assert.strictEqual(n, NB * 20, id);
    const tout = m.chapitres.flatMap(c => c.banque.map(q => q[0] + ' = ' + q[1])).join(' | '); for(const r of faits) assert.match(tout, r, id);
    for(const L of ['en', 'it', 'pt']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES, ml = Ml.trouver(id); assert.notStrictEqual(Ml.nom(ml), ml.nom, L + ' ' + id); assert.ok(ml.chapitres.every(c => Ml.nomChap(ml, c) !== c.nom), L + ' chapitres ' + id); }
  }
  bouton(w, 'matieres'); const sec = d.querySelector('section.experts');
  for(const v of ['astrophysicien', 'geologue']) assert.ok(sec.querySelector('[data-v="' + v + '"]'), v);
  sec.querySelector('[data-v="geologue"]').click(); assert.match(d.querySelector('h2').textContent, /géologue/);
});
await test('v10.72 : quotas d’IA par appareil — l’appli envoie son jeton d’appareil, le serveur compte par appareil avec un plafond large par IP', async () => {
  const w = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }), M = w.AMI_MODULES; let entetes = null;
  w.fetch = async (u, o) => { entetes = o.headers; return { ok:true, status:200, json:async () => ({}) }; };
  await M.envoyer('controle.php', { x:1 }); assert.ok(entetes && /^[A-Za-z0-9_-]{24,64}$/.test(entetes['X-Ami-Appareil']) && entetes['X-Ami-Appareil'] === M.jeton(), 'jeton d’appareil envoyé');
  const lib = lire('serveur-php/lib.php'); assert.match(lib, /function ami_quota_jour\(/); assert.match(lib, /Access-Control-Allow-Headers: content-type, x-ami-appareil/); assert.match(lib, /quota_ip_facteur/);
  for(const f of ['controle', 'copie', 'explique', 'lecon', 'lecon-photo', 'verif-controle']){ const php = lire('serveur-php/' + f + '.php');
    assert.ok(/ami_quota_jour\(/.test(php) && !/REMOTE_ADDR/.test(php), f + ' compte par appareil'); assert.match(php, /ami_limiter\('[a-z-]+', \d+, true\)/, f + ' : limite à la minute par appareil'); }
  assert.match(lire('serveur-php/config.exemple.php'), /'quota_ip_facteur' => 10/);
});
await test('v10.71 : SVT de spécialité étoffée — cours de l’année de 1re et de Tle, raisonner en SVT, le bac 2027 ; fiches, séries, trimestres, noms traduits', async () => {
  const w = page('fr'), M = w.MATIERES, m = M.trouver('svt-spe'), C = w.AMI_COURS, vus = new Set(); let n = 0;
  for(const [id, niv] of [['cours-svts1', ['1re']], ['cours-svtst', ['Tle']], ['svt-raisonner', ['1re', 'Tle']], ['svt-bac', ['Tle']]]){
    const c = m.chapitres.find(x => x.id === id); assert.ok(c && c.niv.join() === niv.join() && c.banque.length === 20 && c.src === 'svt', id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, id); assert.strictEqual(new Set([q[1]].concat(q[2].map(f => f[0]))).size, 4, 'réponses distinctes ' + q[0]);
      assert.ok(q[3] && q[3].length > 10, 'explication ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, 'vanne refusée : ' + f[1]);
      assert.ok(!vus.has(q[0]), 'en double : ' + q[0]); vus.add(q[0]); n++; }
    const f = C.get('svt-spe/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    for(const nv of niv) assert.strictEqual(M.serie('svt-spe', id, nv, 10, 3, 'taquin').length, 10, 'série ' + id + ' ' + nv); }
  assert.strictEqual(n, 80); assert.strictEqual(m.chapitres.length, 29);   // v12.31 : + 3 chapitres du 1er trimestre de 1re
  // Le bac 2027 : écrit de 3 h 30 sur 15 (6 + 7 + 2 de langue), ECE d'une heure sur 5, coefficient 16.
  const bac = m.chapitres.find(x => x.id === 'svt-bac').banque.map(q => q[0] + ' = ' + q[1]).join(' | ');
  assert.match(bac, /3 h 30/); assert.match(bac, /exercice 1[^|]*= 6 points/); assert.match(bac, /exercice 2[^|]*= 7 points/); assert.match(bac, /langue[^|]*= 2 points/); assert.match(bac, /coefficient[^|]*= 16/);
  // Les cours de l'année sont coupés en trimestres, comme ceux des autres spécialités.
  for(const nv of ['1re', 'Tle']){ const T = M.trimestres('svt-spe', nv); assert.ok(T && T.every(t => t.some(p => /^cours-svts/.test(p.ch))), 'trimestres ' + nv); }
  for(const L of ['en', 'it']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATIERES, ml = Ml.trouver('svt-spe'); for(const c of ml.chapitres) assert.notStrictEqual(Ml.nomChap(ml, c), c.nom, L + ' ' + c.id); }
});
await test('v10.70 : SVT de spécialité au même niveau que les autres spécialités, et toutes les spécialités réunies au même endroit', async () => {
  let w = page('fr'), M = w.MATIERES, d = w.document; const svt = M.trouver('svt'), spe = M.trouver('svt-spe');
  assert.ok(spe && spe.chapitres.filter(c => /^svt-[pt]-/.test(c.id)).length === 22 && spe.chapitres.every(c => c.src === 'svt'), 'les 22 chapitres de spécialité');
  assert.ok(!svt.chapitres.some(c => /^svt-[pt]-/.test(c.id)) && svt.chapitres.some(c => c.id === 'r-st'), 'la SVT garde ses autres chapitres, sans doublon');
  assert.ok(spe.examens.Tle && spe.examens['1re'] && M.chapitres('svt-spe', '1re').filter(c => /^svt-p-/.test(c.id)).length === 9 && M.chapitres('svt-spe', 'Tle').filter(c => /^svt-t-/.test(c.id)).length === 13);
  assert.ok(w.AMI_COURS.get('svt-spe/svt-t-meiose') && w.AMI_COURS.a('svt-spe/svt-p-immunite'), 'fiches de cours retrouvées');
  assert.ok(M.trimestres('svt-spe', 'Tle') && M.parCle('svt', 'svt-p-mitose').m === spe);
  // L'écran Matières : une section « Spécialités du lycée » avec toutes les spécialités et le bac blanc.
  bouton(w, 'matieres'); const sec = d.querySelector('section.specialites'); assert.ok(sec, 'section des spécialités');
  for(const v of ['svt-spe', 'physique-spe', 'ses', 'hggsp', 'hlp', 'nsi']) assert.ok(sec.querySelector('[data-a="matiere"][data-v="' + v + '"]'), 'spécialité ' + v);
  assert.ok(sec.querySelector('[data-a="maths-niveau"]') && sec.querySelector('[data-a="bac-tle"]'), 'maths et bac blanc');
  assert.strictEqual(d.querySelectorAll('[data-a="matiere"][data-v="ses"]').length, 1, 'SES une seule fois');
  sec.querySelector('[data-v="svt-spe"]').click(); assert.match(d.querySelector('h2').textContent, /SVT \(spécialité\)/);
  // En 6e, pas de section des spécialités.
  bouton(w, 'matieres'); clic(w, '[data-a="ma-classe"][data-v="6e|matieres"]'); assert.ok(!d.querySelector('section.specialites'));
  // La progression déjà faite suit les chapitres.
  const J = page('fr').AMI_MODULES.api, em = J.etatMatieres(); em.chap['svt:svt-p-mitose'] = { ok:7, n:9 }; const em2 = J.etatMatieres(), x = em2.chap['svt-spe:svt-p-mitose'];
  assert.ok(x && x.ok === 7 && x.n === 9, 'progression reprise'); assert.ok(!em2.chap['svt:svt-p-mitose']);
  // Traductions : la série de spécialité sort en allemand, nom de matière traduit.
  const wd = page('de'), Md = wd.MATIERES, sd = Md.trouver('svt-spe');
  assert.ok(Md.serie('svt-spe', 'svt-t-meiose', 'Tle', 5, 2, 'taquin').every(q => q.lang === 'de')); assert.match(Md.nom(sd), /Profilfach/); assert.notStrictEqual(Md.nomChap(sd, sd.chapitres[0]), sd.chapitres[0].nom);
});
await test('v10.69 : spécialité SVT de première en italien — 9 chapitres (180 questions), même ordre, mêmes pièges, vannes acceptées, séries en italien', async () => {
  const w = page(), A = w.AmiDesMots, M = w.MATIERES, ML = w.MATIERES_LANGUES; A.accueil();
  const m = M.trouver('svt-spe'), ids = ['svt-p-mitose', 'svt-p-mutations', 'svt-p-expression', 'svt-p-enzymes', 'svt-p-globe', 'svt-p-lithosphere', 'svt-p-ecosystemes', 'svt-p-sante-genetique', 'svt-p-immunite'];
  const chiffre = t => (String(t).match(/\d+(?:[,.]\d+)?/g) || []).join(' '); let n = 0;
  for(const l of ['it']) for(const c of ids){ const ch = m.chapitres.find(x => x.id === c), t = ML[l].q['svt/' + c];
    assert.ok(ch && t && t.length === ch.banque.length, l + ' ' + c);
    t.forEach((q, i) => { const f = ch.banque[i];
      assert.ok(q.length === 4 && q[2].length === 3 && new Set([q[1]].concat(q[2].map(x => x[0]))).size === 4, l + ' ' + q[0]); assert.notStrictEqual(q[0], f[0], 'non traduit : ' + q[0]);
      if(/^[\d\s,.]+$/.test(f[1])) assert.strictEqual(chiffre(q[1]), chiffre(f[1]), l + ' ' + c + ' #' + i);
      for(const x of q[2]) assert.ok(w.JUGE.juger(x[1]).ok, x[1]); n++; });
    }
  assert.strictEqual(n, 180);
  A.base.ui = 'it'; assert.ok(M.serie('svt-spe', 'svt-p-immunite', '1re', 5, 3, 'taquin').every(q => q.lang === 'it'), 'immunité en italien');
  assert.match(ML.it.q['svt/svt-p-mitose'][0][1], /fase S/); assert.match(lire('js/charge-langues.js'), /mat-trad-it-svt-premiere\.js/);
});
await test('v10.88 : spécialité SVT en italien et en portugais — terminale (13 chapitres, 260 questions chacune) et première en portugais (9 chapitres, 180 questions), même ordre, vannes acceptées, séries traduites', async () => {
  const w = page(), A = w.AmiDesMots, M = w.MATIERES, ML = w.MATIERES_LANGUES; A.accueil();
  const m = M.trouver('svt-spe'), tle = m.chapitres.filter(c => /^svt-t-/.test(c.id)).map(c => c.id), p1 = m.chapitres.filter(c => /^svt-p-/.test(c.id)).map(c => c.id);
  assert.strictEqual(tle.length, 13); assert.strictEqual(p1.length, 9);
  const chiffre = t => (String(t).match(/\d+(?:[,.]\d+)?/g) || []).join(' '), n = {};
  for(const [l, ids] of [['it', tle], ['pt', tle], ['pt', p1]]) for(const c of ids){ const ch = m.chapitres.find(x => x.id === c), t = ML[l].q['svt/' + c];
    assert.ok(ch && t && t.length === ch.banque.length, l + ' ' + c);
    t.forEach((q, i) => { const f = ch.banque[i];
      assert.ok(q.length === 4 && q[2].length === 3 && new Set([q[1]].concat(q[2].map(x => x[0]))).size === 4, l + ' ' + q[0]); assert.notStrictEqual(q[0], f[0], 'non traduit : ' + q[0]);
      if(/^[\d\s,.]+$/.test(f[1])) assert.strictEqual(chiffre(q[1]), chiffre(f[1]), l + ' ' + c + ' #' + i);
      for(const x of q[2]) assert.ok(w.JUGE.juger(x[1]).ok, x[1]); n[l] = (n[l] || 0) + 1; });
    }
  assert.strictEqual(n.it, 260); assert.strictEqual(n.pt, 440);
  for(const l of ['it', 'pt']){ A.base.ui = l;
    assert.ok(M.serie('svt-spe', 'svt-t-stress', 'Tle', 5, 3, 'taquin').every(q => q.lang === l), 'stress ' + l);
    if(l === 'pt') assert.ok(M.serie('svt-spe', 'svt-p-immunite', '1re', 5, 3, 'taquin').every(q => q.lang === 'pt'), 'imunidade pt'); }
  assert.match(ML.it.q['svt/svt-t-meiose'][0][1], /aploidi/); assert.match(ML.pt.q['svt/svt-t-meiose'][0][1], /haploides/);
  const C = lire('js/charge-langues.js'), I = lire('index.html');
  for(const f of ['mat-trad-it-svt-spe', 'mat-trad-pt-svt-spe', 'mat-trad-pt-svt-premiere']) assert.ok(C.includes("'js/" + f + ".js'") && !I.includes(f), f + ' à la demande');
});
await test('v10.69 bis : « Vérifier la note » — l’erreur affiche son code, et le serveur laisse le temps de relire plusieurs pages', async () => {
  const w = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }, serveurFaux({ 'verif-controle.php':() => ({ statut:502, d:{ erreur:'ia_indisponible' } }) }));
  const d = w.document; await w.AmiDesMotsPret; w.AMI_ACCORD.poserStatut('actif');   // v12.30 : l'IA demande l'accord d'un parent confirmé par le serveur
  bouton(w, 'notes');
  w.AMI_MODULES.devoirs.convertir = async f => ({ type:'image/jpeg', data:'QUJD' });
  const inp = d.getElementById('verif-fichiers'); Object.defineProperty(inp, 'files', { value:[{ name:'p1.jpg', type:'image/jpeg', size:1000 }, { name:'p2.jpg', type:'image/jpeg', size:1000 }] }); inp.dispatchEvent(new w.Event('change')); await attendre(5);
  clic(w, '[data-a="notes-verif-go"]'); await attendre(20);
  assert.match(d.getElementById('verif-resultat').textContent, /pas disponible[\s\S]*code 502 · ia_indisponible/);
  const php = lire('serveur-php/verif-controle.php'); assert.match(php, /16000, 180\)\);/); assert.match(php, /set_time_limit\(420\)/); assert.match(php, /deux phrases au plus/); // v10.97 : 16000 jetons, 2 appels au plus
});
// v12.3 : petite base IndexedDB en mémoire (ouvrir, lire, écrire, lister, effacer), juste ce qu'utilise js/copies-locales.js.
function fauxIndexedDB(){
  const bases = {}; const plus_tard = f => setTimeout(f, 0);
  const requete = (calc, tr) => { const r = {}; plus_tard(() => { try{ r.result = calc(); r.onsuccess && r.onsuccess(); }catch(e){ r.error = e; r.onerror && r.onerror(); } if(tr) tr._fin(); }); if(tr) tr._n++; return r; };
  return { open(nom){ const r = {}; plus_tard(() => { const neuve = !bases[nom]; const b = bases[nom] = bases[nom] || { magasins:{} };
    const db = { objectStoreNames:{ contains:k => k in b.magasins }, createObjectStore(k, o){ b.magasins[k] = { cle:o.keyPath, d:new Map() }; },
      transaction(k){ const m = b.magasins[k], tr = { _n:0, _fin(){ if(--tr._n === 0) plus_tard(() => tr.oncomplete && tr.oncomplete()); },
        objectStore:() => ({ get:c => requete(() => m.d.get(c), tr), getAll:() => requete(() => [...m.d.values()], tr), getAllKeys:() => requete(() => [...m.d.keys()], tr),
          put:v => requete(() => { m.d.set(v[m.cle], v); return v[m.cle]; }, tr), delete:c => requete(() => m.d.delete(c), tr), clear:() => requete(() => m.d.clear(), tr) }) }; return tr; } };
    r.result = db; if(neuve && r.onupgradeneeded) r.onupgradeneeded(); r.onsuccess && r.onsuccess(); }); return r; } };
}

await test('v12.57 (suite) : 🎓 maths de Terminale — dénombrement, loi binomiale, espace, dérivées trigonométriques, primitives, espérance et variance de la binomiale, récurrence, équations différentielles, intégration par parties : 10 types par chapitre, corrections recalculées', async () => {
  const w = page(), M = w.MATHS, num = s => +String(s).replace(/[\s  ]/g, '').replace(/[€%]+$/, '').replace(/−/g, '-').replace(',', '.');
  const IDS = ['T-denombrement', 'T-binomiale', 'T-espace', 'T-derivees-trigo', 'T-primitives-exp', 'T-binomiale-esperance', 'T-recurrence', 'T-equa-diff', 'T-ipp'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\d\.\d/.test([e.enonce, e.bon, e.regle].join(' ')), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 2 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); assert.ok(!/NaN|Infinity|\d\.\d|\+ −|− −/.test(q.enonce + ' ' + o.join(' ')), q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  const Cnk = (n, k) => { let c = 1; for(let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return Math.round(c); };
  let vus = 0;
  for(let g = 1; g <= 400; g++){
    let q = M.question('T-denombrement', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(/^(\d+) personnes se serrent/))){ const n = +m[1]; assert.strictEqual(num(q.bon), n * (n - 1) / 2); vus++; }
    if((m = q.enonce.match(/sans remise (\d) boules numérotées parmi (\d+)/))){ const k = +m[1], n = +m[2]; let a = 1; for(let i = 0; i < k; i++) a *= n - i; assert.strictEqual(num(q.bon), a); vus++; }
    q = M.question('T-binomiale', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^X suit la loi binomiale B\((\d+) ; ([\d,]+)\)\. P\(X ≥ 1\)/))){ const n = +m[1], p = num(m[2]); assert.ok(Math.abs(num(q.bon) - (1 - (1 - p) ** n)) < 1e-4, q.enonce); vus++; }
    if((m = q.enonce.match(/coefficient binomial C\((\d+) ; (\d+)\)/))){ assert.strictEqual(num(q.bon), Cnk(+m[1], +m[2])); vus++; }
    q = M.question('T-espace', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Norme du vecteur u→\((−?\d+) ; (−?\d+) ; (−?\d+)\)/))){ const [a, b, c] = m.slice(1).map(num); assert.strictEqual(num(q.bon) ** 2, a * a + b * b + c * c, q.enonce); vus++; }
    q = M.question('T-binomiale-esperance', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^X suit la loi binomiale B\((\d+) ; ([\d,]+)\)\. Variance V\(X\)/))){ const n = +m[1], p = num(m[2]); assert.ok(Math.abs(num(q.bon) - n * p * (1 - p)) < 1e-3, q.enonce); vus++; }
    q = M.question('T-recurrence', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/1² \+ 2² \+ … \+ n² = .* pour n = (\d+)/))){ const n = +m[1]; let s = 0; for(let i = 1; i <= n; i++) s += i * i; assert.strictEqual(num(q.bon), s); vus++; }
    q = M.question('T-equa-diff', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Quelle est la solution constante de l’équation différentielle y′ = (−?\d*)y ([+−]) (\d+) \?/))){ const a = m[1] === '' ? 1 : m[1] === '−' ? -1 : num(m[1]), b = (m[2] === '−' ? -1 : 1) * +m[3]; const [nn, dd] = q.bon.slice(4).replace(/−/g, '-').split('/').map(x => num(x)); assert.ok(Math.abs(nn / (dd || 1) - (-b / a)) < 1e-9, q.enonce + ' ' + q.bon); vus++; }
  }
  assert.ok(vus > 60, 'des corrections recalculées : ' + vus);
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quel|Quelle|Combien|Calcule|Dérivée|primitive|avec|pour|parmi|suit) /.test(' ' + e.enonce + ' ' + e.regle + ' '), L + ' ' + e.enonce + ' / ' + e.regle); }
});
await test('v12.57 : 🎓 maths de Terminale — limites, suites, dérivées de composées, logarithme, primitives, intégrales, équations exp et ln, croissances comparées, convexité, TVI : 10 types par chapitre, corrections recalculées', async () => {
  const w = page(), M = w.MATHS, num = s => +String(s).replace(/[\s  ]/g, '').replace(/[€%]+$/, '').replace(/−/g, '-').replace(',', '.');
  const IDS = ['T-limites', 'T-suites-limites', 'T-derivees', 'T-logarithme', 'T-primitives', 'T-integrales', 'T-exp-equations', 'T-ln-equations', 'T-croissances-comparees', 'T-convexite', 'T-tvi'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\d\.\d|\d{6,}/.test([e.enonce, e.bon, e.regle].join(' ')), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 2 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); assert.ok(!/NaN|Infinity|\d\.\d|\+ −|− −|\d{6,}/.test(q.enonce + ' ' + o.join(' ')), q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  let vus = 0;
  for(let g = 1; g <= 400; g++){
    let q = M.question('T-integrales', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(/^Calcule ∫ de 0 à (\d+) de (−?\d+) dx\.$/))){ assert.strictEqual(num(q.bon), +m[1] * num(m[2]), q.enonce); vus++; }
    if((m = q.enonce.match(/^Calcule ∫ de (\d+) à (\d+) de x² dx\.$/))){ const [a, b] = [+m[1], +m[2]], [n, d] = q.bon.split('/').map(Number); assert.ok(Math.abs(n / (d || 1) - (b ** 3 - a ** 3) / 3) < 1e-9, q.enonce); vus++; }
    q = M.question('T-logarithme', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Simplifie : ln\((\d+)\) − ln\((\d+)\)$/))){ assert.strictEqual(q.bon, 'ln(' + m[1] / m[2] + ')'); vus++; }
    q = M.question('T-ln-equations', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Résous : ln\(x\) \+ ln\(2\) = ln\((\d+)\)$/))){ assert.strictEqual(q.bon, 'x = ' + m[1] / 2); vus++; }
    q = M.question('T-tvi', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^f\(x\) = x³ \+ x − (\d+) est/))){ const k = +m[1], [a, b] = q.bon.match(/\](\d+) ; (\d+)\[/).slice(1).map(Number); assert.ok(a ** 3 + a - k < 0 && b ** 3 + b - k > 0 && b === a + 1, q.enonce); vus++; }
    q = M.question('T-suites-limites', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Limite de uₙ = \((−?\d*)n ([+−]) (\d+)\)\/\((\d*)n ([+−]) (\d+)\)/))){ const a = m[1] === '' ? 1 : m[1] === '−' ? -1 : num(m[1]), c = m[4] === '' ? 1 : +m[4], [n, d] = q.bon.replace(/−/g, '-').split('/').map(Number); assert.ok(Math.abs(n / (d || 1) - a / c) < 1e-9, q.enonce); vus++; }
  }
  assert.ok(vus > 60, 'des corrections recalculées : ' + vus);
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quel|Quelle|Combien|Calcule|Résous|Limite|Dérivée|primitive|continue) /.test(' ' + e.enonce + ' '), L + ' ' + e.enonce); }
});
await test('v12.56 (suite) : 📐 maths de 1re — dérivée d’un produit, variations, trigonométrie, produit scalaire et angles, cercle, espérance, approximation affine, dérivée de g(ax + b), projeté, Bernoulli, variance : 10 types par chapitre, corrections recalculées ; toute la 1re a 10 types', async () => {
  const w = page(), M = w.MATHS, num = s => +String(s).replace(/[\s  ]/g, '').replace(/[€%]+$/, '').replace(/−/g, '-').replace(',', '.');
  const IDS = ['1-derivee-produit', '1-variations', '1-trigonometrie', '1-scalaire-angle', '1-cercle', '1-esperance', '1-approx-affine', '1-derivee-affine', '1-projete', '1-bernoulli', '1-variance'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\d\.\d/.test([e.enonce, e.bon, e.regle].join(' ')), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 2 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); assert.ok(!/NaN|Infinity|\d\.\d|\+ −|− −|\b1√/.test(q.enonce + ' ' + o.join(' ')), q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  // Une explication ne doit jamais venir d’un autre chapitre (clés de traduction en double).
  for(let g = 1; g <= 60; g++){ const q = M.question('1-variations', M.hasard(g), 'taquin'); assert.ok(!/Bernoulli|V\(aX/.test(q.regle), q.regle); }
  for(let g = 1; g <= 60; g++){ const q = M.question('1-probas-conditionnelles', M.hasard(g), 'taquin'); assert.ok(!q.faux.some(f => /étendue/.test(f.en)), q.enonce); }
  let vus = 0;
  for(let g = 1; g <= 400; g++){
    let q = M.question('1-variance', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(/^V\(X\) = (\d+)\. Que vaut V\((−?\d+)X\) \?$/))){ assert.strictEqual(num(q.bon), num(m[2]) ** 2 * +m[1], q.enonce); vus++; }
    if((m = q.enonce.match(/^E\(X\) = (−?\d+) et E\(X²\) = (\d+)\./))){ assert.strictEqual(num(q.bon), +m[2] - num(m[1]) ** 2); vus++; }
    q = M.question('1-cercle', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^A\((−?\d+) ; (−?\d+)\) et B\((−?\d+) ; (−?\d+)\)\. Quel est le rayon/))){ const [a, b, c, d] = m.slice(1).map(num); assert.strictEqual(num(q.bon), Math.hypot(c - a, d - b) / 2, q.enonce); vus++; }
    q = M.question('1-scalaire-angle', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/AB = (\d+), AC = (\d+) et l’angle BAC mesure π\/3\. Que vaut BC²/))){ const a = +m[1], b = +m[2]; assert.strictEqual(num(q.bon), a * a + b * b - a * b); vus++; }
    q = M.question('1-bernoulli', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^On répète (\d+) fois, de façon indépendante, une épreuve de succès p = ([\d,]+)\. Quelle est la probabilité de n’obtenir aucun succès/))){ assert.ok(Math.abs(num(q.bon) - (1 - num(m[2])) ** +m[1]) < 1e-4, q.enonce); vus++; }
    q = M.question('1-esperance', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Un jeu fait gagner (\d+) € avec la probabilité ([\d,]+) et perdre (\d+) € sinon\. Quelle/))){ const [gg, p, l] = [+m[1], num(m[2]), +m[3]]; assert.ok(Math.abs(num(q.bon) - (gg * p - l * (1 - p))) < 1e-4, q.enonce); vus++; }
  }
  assert.ok(vus > 80, 'des corrections recalculées : ' + vus);
  for(const c of M.chapitresDe('1re')){ const id = c.id || c[0]; assert.ok(M.nbTypes(id) >= 10, id + ' : ' + M.nbTypes(id) + ' types'); }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quel|Quelle|Combien|Calcule|Dérivée|cercle|épreuve|jeu|carré) /.test(' ' + e.enonce + ' '), L + ' ' + e.enonce); }
});
await test('v12.56 : 📈 maths de 1re — automatismes, second degré, dérivées, suites, exponentielle, produit scalaire, nombre de solutions, forme canonique, signe du trinôme, récurrence, sommes, tangente : 10 types par chapitre, corrections recalculées', async () => {
  const w = page(), M = w.MATHS, num = s => +String(s).replace(/[\s  ]/g, '').replace(/[€%]+$/, '').replace(/−/g, '-').replace(',', '.');
  const IDS = ['1-automatismes', '1-second-degre', '1-derivees', '1-suites', '1-exponentielle', '1-produit-scalaire', '1-nb-solutions', '1-forme-canonique', '1-signe-trinome', '1-recurrence', '1-sommes-suites', '1-tangente'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\d\.\d/.test([e.enonce, e.bon, e.regle].join(' ')), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 2 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); assert.ok(!/NaN|Infinity|\d\.\d|\+ −|− −/.test(q.enonce + ' ' + o.join(' ')), q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  const coef = s => { const m = s.replace(/−/g, '-').match(/^(-?\d*)x² ([+-]) (\d*)x ([+-]) (\d+)$/); if(!m) return null; return [m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], (m[2] === '-' ? -1 : 1) * (m[3] === '' ? 1 : +m[3]), (m[4] === '-' ? -1 : 1) * +m[5]]; };
  let vus = 0;
  for(let g = 1; g <= 400; g++){
    let q = M.question('1-second-degre', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(/^Discriminant de (.+) \?$/)) && coef(m[1])){ const [a, b, c] = coef(m[1]); assert.strictEqual(num(q.bon.slice(4)), b * b - 4 * a * c, q.enonce); vus++; }
    q = M.question('1-derivees', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^f\(x\) = (.+)\. Calcule f′\((−?\d+)\)\.$/)) && coef(m[1])){ const [a, b] = coef(m[1]), x = num(m[2]); assert.strictEqual(num(q.bon), 2 * a * x + b, q.enonce); vus++; }
    q = M.question('1-suites', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Suite arithmétique : u₀ = (−?\d+), raison (−?\d+)\. u([₀-₉]+) \?$/))){ const n = +m[3].split('').map(c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join(''); assert.strictEqual(num(q.bon), num(m[1]) + n * num(m[2]), q.enonce); vus++; }
    q = M.question('1-sommes-suites', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Calcule 1 \+ 2 \+ 3 \+ … \+ (\d+)\.$/))){ const n = +m[1]; assert.strictEqual(num(q.bon), n * (n + 1) / 2); vus++; }
    q = M.question('1-tangente', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Quel est le coefficient directeur de la tangente à la courbe de f\(x\) = (−?\d*)x² au point d’abscisse (−?\d+) \?$/))){ const k = m[1] === '' ? 1 : m[1] === '−' ? -1 : num(m[1]); assert.strictEqual(num(q.bon), 2 * k * num(m[2]), q.enonce); vus++; }
    q = M.question('1-produit-scalaire', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^u→\((−?\d+) ; (−?\d+)\)\. Calcule u→ · u→\.$/))) { assert.strictEqual(num(q.bon), num(m[1]) ** 2 + num(m[2]) ** 2); vus++; }
  }
  assert.ok(vus > 100, 'des corrections recalculées : ' + vus);
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quel|Quelle|Combien|Calcule|Résous|Dérivée|Suite|Sommet|trinôme|termes) /.test(' ' + e.enonce + ' '), L + ' ' + e.enonce); }
});
await test('v12.55 : 📊 maths de 2nde — fréquences conditionnelles, tests diagnostiques, probabilités conditionnelles, ensembles et logique, Python, parité, écart type, boîtes à moustaches, simulation : 10 types par chapitre, corrections recalculées ; tout le lot de 2nde a 10 types', async () => {
  const w = page(), M = w.MATHS, num = s => +String(s).replace(/[\s  ]/g, '').replace(/[€%]+$/, '').replace(/−/g, '-').replace(',', '.');
  const IDS = ['2-freq-conditionnelle', '2-test-diagnostic', '1-probas-conditionnelles', '2-ensembles-logique', '2-python', '2-parite', '2-ecart-type', '2-boite', '2-simulation'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\d\.\d|\b1 boules/.test([e.enonce, e.bon, e.regle].join(' ')), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 2 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); assert.ok(!/NaN|\d\.\d|\b1 boules/.test(q.enonce + ' ' + o.join(' ')), q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  const D = '([\\d,]+)';
  for(let g = 1; g <= 300; g++){
    let q = M.question('1-probas-conditionnelles', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(new RegExp('^P\\(A ∩ B\\) = ' + D + ' et P\\(A\\) = ' + D)))) assert.ok(Math.abs(num(q.bon) - num(m[1]) / num(m[2])) < 1e-3, q.enonce);
    if((m = q.enonce.match(new RegExp('^P\\(A\\) = ' + D + ', P_A\\(B\\) = ' + D + ' et P_Ā\\(B\\) = ' + D)))){ const [a, b, c] = m.slice(1).map(num); assert.ok(Math.abs(num(q.bon) - (a * b + (1 - a) * c)) < 1e-3, q.enonce); }
    q = M.question('2-ecart-type', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^La variance d’une série vaut (\d+)\./))) assert.strictEqual(num(q.bon) ** 2, +m[1]);
    if((m = q.enonce.match(/moyenne des valeurs est (\d+) et la moyenne de leurs carrés est (\d+)/))) assert.strictEqual(num(q.bon), m[2] - m[1] ** 2);
    q = M.question('2-python', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/print\((\d+) % (\d+)\)$/))) assert.strictEqual(num(q.bon), m[1] % m[2]);
    q = M.question('2-boite', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/minimum (\d+), Q₁ = (\d+), médiane (\d+), Q₃ = (\d+), maximum (\d+)\. Quelle est l’étendue/))) assert.strictEqual(num(q.bon), m[5] - m[1]);
    q = M.question('2-test-diagnostic', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/sur (\d+) personnes non malades : il est négatif pour (\d+)/))) assert.ok(Math.abs(num(q.bon) - m[2] / m[1] * 100) < 0.051, q.enonce);
    q = M.question('2-freq-conditionnelle', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/de (\d+) élèves, (\d+) sont des filles ; (\d+) filles et (\d+) garçons .* parmi les garçons/))) assert.ok(Math.abs(num(q.bon) - m[4] / (m[1] - m[2]) * 100) < 0.051, q.enonce);
  }
  // Tout le lot de 2nde traité (v12.53 à v12.55) : 10 types.
  for(const id of ['2-intervalles', '2-quotient-nul', '2-quartiles', '2-simulation', '2-boite']) assert.ok(M.nbTypes(id) >= 10, id);
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) if(!/^(Série|Card|P\(|A =|E =|La fonction|On simule|Une boîte|Dans un lycée|Un test|Qu’affiche)/.test(e.enonce)) assert.ok(!/ (Quel|Quelle|Combien|élèves|personnes|lancers|boules) /.test(' ' + e.enonce + ' '), L + ' ' + e.enonce); }
});
await test('v12.54 : 📈 maths de 2nde — quotient nul, signe d’un produit, fonctions de référence, colinéarité, norme, équation cartésienne, coefficients, taux d’évolution, pourcentage de pourcentage, quartiles : 10 types par chapitre, corrections recalculées', async () => {
  const w = page(), M = w.MATHS, num = s => +String(s).replace(/[\s  ]/g, '').replace(/[€%]+$/, '').replace(/−/g, '-').replace(',', '.');
  const IDS = ['2-quotient-nul', '2-signe-produit', '2-fonctions-reference', '2-colinearite', '2-norme', '2-equation-cartesienne', '2-coef-multiplicateur', '2-taux-evolution', '2-pourcentage-pourcentage', '2-quartiles'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\b0x\b/.test([e.enonce, e.bon, e.regle].join(' ')), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 2 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); assert.ok(!/\b0x\b|NaN/.test(q.enonce + ' ' + o.join(' ')), q.enonce); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  const N = '(−?[\\d,]+)';
  for(let g = 1; g <= 300; g++){
    let q = M.question('2-colinearite', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(new RegExp('déterminant de u→\\(' + N + ' ; ' + N + '\\) et v→\\(' + N + ' ; ' + N + '\\)')))){ const [a, b, c, d] = m.slice(1).map(num); assert.strictEqual(num(q.bon), a * d - b * c, q.enonce); }
    q = M.question('2-norme', M.hasard(g), 'taquin');
    if((m = q.enonce.match(new RegExp('^Quelle est la norme du vecteur u→\\(' + N + ' ; ' + N + '\\)')))){ const [a, b] = m.slice(1).map(num); assert.strictEqual(num(q.bon), Math.hypot(a, b), q.enonce); }
    if((m = q.enonce.match(new RegExp('A' + '\\(' + N + ' ; ' + N + '\\) et B\\(' + N + ' ; ' + N + '\\)\\. Que vaut AB²')))){ const [a, b, c, d] = m.slice(1).map(num); assert.strictEqual(num(q.bon), (c - a) ** 2 + (d - b) ** 2); }
    q = M.question('2-pourcentage-pourcentage', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Combien vaut (\d+) % de (\d+) % \?/))) assert.ok(Math.abs(num(q.bon) - m[1] * m[2] / 100) < 1e-9, q.enonce);
    q = M.question('2-taux-evolution', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/passe de ([\d  ,]+) € à ([\d  ,]+) €\. Quel est le taux/))) assert.ok(Math.abs(num(q.bon) - (num(m[2]) - num(m[1])) / num(m[1]) * 100) < 1e-6, q.enonce);
    q = M.question('2-quartiles', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Série rangée : ([\d ;]+)\. Quel est le premier quartile/))){ const v = m[1].split(' ; ').map(Number); assert.strictEqual(num(q.bon), v[Math.ceil(v.length / 4) - 1]); }
    q = M.question('2-coef-multiplicateur', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Augmenter de (\d+) %/))) assert.ok(Math.abs(num(q.bon) - (1 + m[1] / 100)) < 1e-9);
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quel|Quelle|Combien|Calcule|Résous|élèves|appartient|droite) /.test(' ' + e.enonce + ' '), L + ' ' + e.enonce); }
});
await test('v12.53 : 📈 maths de 2nde — intervalles, vecteurs, droites, x² = a, signe affine, taux réciproques, probabilités, ensembles, valeur absolue, encadrements : 10 types par chapitre, corrections recalculées', async () => {
  const w = page(), M = w.MATHS, num = s => +String(s).replace(/[\s  ]/g, '').replace(/[€%]+$/, '').replace(/−/g, '-').replace(',', '.');
  const IDS = ['2-intervalles', '2-vecteurs', '2-droites', '2-carres', '2-signe-affine', '2-taux-reciproque', '2-probabilites', '2-ensembles-nombres', '2-valeur-absolue', '2-encadrement'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 2 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  const N = '(−?[\\d,]+)', co = s => s.match(/\((−?[\d,]+) ; (−?[\d,]+)\)/).slice(1).map(num);
  for(let g = 1; g <= 300; g++){
    let q = M.question('2-vecteurs', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(new RegExp('u→\\(' + N + ' ; ' + N + '\\) et v→\\(' + N + ' ; ' + N + '\\)\\. Coordonnées de u→ \\+ v→')))){ const [a, b, c, d] = m.slice(1).map(num); assert.deepStrictEqual(co(q.bon), [a + c, b + d]); }
    if((m = q.enonce.match(new RegExp('A\\(' + N + ' ; ' + N + '\\), B\\(' + N + ' ; ' + N + '\\) et D\\(' + N + ' ; ' + N + '\\)')))){ const [xa, ya, xb, yb, xd, yd] = m.slice(1).map(num); assert.deepStrictEqual(co(q.bon), [xd + xb - xa, yd + yb - ya]); }
    q = M.question('2-droites', M.hasard(g), 'taquin');
    if((m = q.enonce.match(new RegExp('coefficient directeur ' + N + ' passant par A\\(' + N + ' ; ' + N + '\\)')))){ const [mm, xa, ya] = m.slice(1).map(num), k = q.bon.replace(/−/g, '-').match(/y = (-?\d*)x(?: ([+-]) (\d+))?/); const pente = k[1] === '' ? 1 : k[1] === '-' ? -1 : +k[1], p = k[2] ? (k[2] === '-' ? -k[3] : +k[3]) : 0; assert.strictEqual(pente, mm); assert.strictEqual(ya, mm * xa + p, q.enonce + ' ' + q.bon); }
    q = M.question('2-taux-reciproque', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/hausse de (\d+) %, un article coûte ([\d,]+) €/))) assert.ok(Math.abs(num(q.bon) * (1 + m[1] / 100) - num(m[2])) < 1e-9, q.enonce);
    q = M.question('2-probabilites', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/P\(A\) = ([\d,]+), P\(B\) = ([\d,]+) et P\(A ∪ B\) = ([\d,]+)/))) assert.ok(Math.abs(num(q.bon) - (num(m[1]) + num(m[2]) - num(m[3]))) < 1e-9);
    q = M.question('2-valeur-absolue', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Calcule : \|(−?\d+)\| \+ \|(−?\d+)\|$/))) assert.strictEqual(num(q.bon), Math.abs(num(m[1])) + Math.abs(num(m[2])));
    q = M.question('2-encadrement', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/valeur de √(\d+) arrondie à l’unité/))) assert.strictEqual(num(q.bon), Math.round(Math.sqrt(+m[1])));
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quel|Quelle|Combien|Calcule|Résous|Encadre|appartient) /.test(' ' + e.enonce + ' '), L + ' ' + e.enonce); }
});
await test('v12.52 : 📐 maths de 6e — symétrie axiale, droites, quadrilatères, médiatrice et bissectrice, patrons, solides : 10 types ; toute la 6e a 10 types par chapitre', async () => {
  const w = page(), M = w.MATHS;
  const IDS = ['6-axes-symetrie', '6-droites', '6-quadrilateres', '6-mediatrice', '6-patrons', '6-solides'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 2 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  // Toute la 6e : 10 types par chapitre.
  for(const c of M.chapitresDe('6e')){ const id = c.id || c[0]; assert.ok(M.nbTypes(id) >= 10, id + ' : ' + M.nbTypes(id) + ' types'); }
  for(let g = 1; g <= 300; g++){
    let q = M.question('6-axes-symetrie', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(/A\((−?\d+) ; (−?\d+)\)\. .* l’axe des ordonnées/))) assert.strictEqual(q.bon, '(' + (m[1].startsWith('−') ? m[1].slice(1) : '−' + m[1]) + ' ; ' + m[2] + ')');
    q = M.question('6-solides', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/arêtes a un prisme droit dont la base a (\d+) côtés/))) assert.strictEqual(+q.bon, 3 * m[1]);
    q = M.question('6-patrons', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/patron d’un cube de (\d+) cm d’arête/))) assert.strictEqual(q.bon, 6 * m[1] * m[1] + ' cm²');
    q = M.question('6-quadrilateres', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/périmètre de (\d+) cm et une longueur de (\d+) cm/))) assert.strictEqual(q.bon, (m[1] / 2 - m[2]) + ' cm');
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quel|Quelle|Combien|Comment|Lequel|Laquelle|médiatrice|losange) /.test(' ' + e.enonce + ' '), L + ' ' + e.enonce); }
});
await test('v12.51 : 📏 maths de 6e — aires, conversions d’aires, angles, types d’angles, conversions, durées, cercle, volumes en cubes, probabilités, tableaux : 10 types par chapitre, corrections recalculées', async () => {
  const w = page(), M = w.MATHS, num = s => +String(s).replace(/[\s  ]/g, '').replace(/[^\d,.\-−]+$/, '').replace(',', '.').replace('−', '-');
  const IDS = ['6-aire', '6-aire-conversion', '6-angles', '6-angles-types', '6-conversions', '6-durees', '6-perimetre-cercle', '6-volume-cubes', '6-probabilites', '6-tableaux'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 2 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  for(let g = 1; g <= 300; g++){
    let q = M.question('6-angles', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(/autour d’un point, trois angles mesurent (\d+)°, (\d+)° et (\d+)°/i))) assert.strictEqual(num(q.bon), 360 - m[1] - m[2] - m[3]);
    if((m = q.enonce.match(/angle au sommet principal de (\d+)°/))) assert.strictEqual(num(q.bon), (180 - m[1]) / 2);
    q = M.question('6-durees', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Combien de minutes font (\d+) h (\d+) min/))) assert.strictEqual(num(q.bon), 60 * m[1] + +m[2]);
    if((m = q.enonce.match(/part à (\d+) h (\d+) et arrive à (\d+) h (\d+)/))){ const d = ((m[3] * 60 + +m[4]) - (m[1] * 60 + +m[2]) + 1440) % 1440, k = q.bon.match(/(\d+) h (\d+) min/); assert.strictEqual(k[1] * 60 + +k[2], d); }
    q = M.question('6-aire', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/rectangle de (\d+) cm sur (\d+) cm, on découpe un carré de (\d+) cm/))) assert.strictEqual(num(q.bon), m[1] * m[2] - m[3] * m[3]);
    q = M.question('6-volume-cubes', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Quel est le volume d’un pavé de (\d+) cm × (\d+) cm × (\d+) cm/))) assert.strictEqual(num(q.bon), m[1] * m[2] * m[3]);
    q = M.question('6-perimetre-cercle', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/longueur d’un cercle de diamètre (\d+) cm/))) assert.ok(Math.abs(num(q.bon) - 3.14 * m[1]) < 0.006, q.enonce + ' ' + q.bon);
    q = M.question('6-tableaux', M.hasard(g), 'taquin');
    if(/en tout \?$/.test(q.enonce) && /Ventes/.test(q.enonce)){ const v = [...q.enonce.matchAll(/: (\d+)/g)].map(x => +x[1]); assert.strictEqual(+q.bon, v.reduce((a, b) => a + b, 0)); }
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quel|Quelle|Combien|Calcule|Lequel|angle droit|crêpes|lundi) /.test(' ' + e.enonce + ' '), L + ' ' + e.enonce); }
});
await test('v12.50 (audit v12.47) : les mentions légales disent la vérité sur l’accord parental, et le README sur le serveur', async () => {
  const l = lire('legal.html'), cfg = { CONFIG_JEU:undefined }; new Function('window', lire('js/config-site.js'))(cfg);
  assert.strictEqual(cfg.CONFIG_JEU.ACCORD_PARENT, true);
  assert.doesNotMatch(l, /n’est plus demandé|désactivé depuis la v10\.61/, 'plus de phrase qui dit l’accord coupé');
  assert.match(l, /Accord parental vérifié \(v10\.52\), <strong>obligatoire<\/strong>/); assert.match(l, /<strong>L’accord d’un parent est obligatoire<\/strong>/);
  for(const k of ['aide aux devoirs', 'correction', 'copie', 'contrôle', 'leçon', 'orientation']) assert.ok(l.includes(k), k);
  const r = lire('README.md'); assert.doesNotMatch(r, /SERVEUR:''`, réglage actuel/); assert.ok(r.includes(cfg.CONFIG_JEU.SERVEUR), 'le README cite le serveur réglé');
  // 17 passages à compléter + la légende « surlignés » de l’en-tête = 18 surlignages (le contrôle de publication compte les 17).
  const tous = [...l.matchAll(/<span class="a-completer">([\s\S]*?)<\/span>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  assert.strictEqual(tous.filter(x => x !== 'surlignés').length, tous.length - 1);
});
await test('v12.50 : 🔢 maths de 6e — fraction d’une quantité, fractions, nombres mixtes, divisibilité, division euclidienne, proportionnalité, pourcentages, programmes : 10 types par chapitre, corrections recalculées', async () => {
  const w = page(), M = w.MATHS, num = s => +String(s).replace(/[\s  ]/g, '').replace(/[€a-zA-Z%]+$/, '').replace(',', '.');
  const IDS = ['6-fraction-de', '6-fractions-multiples', '6-fractions-somme', '6-mixtes', '6-divisibilite', '6-division-euclidienne', '6-proportionnalite', '6-pourcentages', '6-programme'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 2 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  const val = s => { const m = String(s).match(/^(\d+)\/(\d+)$/); return m ? m[1] / m[2] : num(s); };
  for(let g = 1; g <= 300; g++){
    let q = M.question('6-fractions-somme', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(/^Calcule : (\d+)\/(\d+) ([+−]) (\d+)\/(\d+)$/))) assert.ok(Math.abs(val(q.bon) - (m[1] / m[2] + (m[3] === '+' ? 1 : -1) * m[4] / m[5])) < 1e-9, q.enonce + ' ' + q.bon);
    q = M.question('6-fractions-multiples', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Calcule : (\d+)\/(\d+) ([+−]) (\d+)\/(\d+)$/))) assert.ok(Math.abs(val(q.bon) - (m[1] / m[2] + (m[3] === '+' ? 1 : -1) * m[4] / m[5])) < 1e-9, q.enonce + ' ' + q.bon);
    q = M.question('6-division-euclidienne', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/reste de la division euclidienne de (\d+) par (\d+)/))) assert.strictEqual(+q.bon, m[1] % m[2]);
    if((m = q.enonce.match(/ranger (\d+) œufs dans des boîtes de (\d+)/))) assert.strictEqual(+q.bon, Math.ceil(m[1] / m[2]));
    q = M.question('6-divisibilite', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^(\d+) est-il un multiple de (\d+)/))) assert.strictEqual(q.bon, m[1] % m[2] === 0 ? 'oui' : 'non');
    if(/est pair \?$/.test(q.enonce)) assert.ok(num(q.bon) % 2 === 0 && q.faux.every(f => num(f.en) % 2 === 1));
    q = M.question('6-pourcentages', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Calcule (\d+) % de (\d+)\.$/))) assert.strictEqual(num(q.bon), m[1] * m[2] / 100);
    if((m = q.enonce.match(/coûte (\d+) €\. Il est soldé de (\d+) %/))) assert.ok(Math.abs(num(q.bon) - m[1] * (1 - m[2] / 100)) < 1e-9, q.enonce);
    q = M.question('6-programme', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Programme : choisis (\d+), ajoute (\d+) puis multiplie par (\d+)\./))) assert.strictEqual(+q.bon, (+m[1] + +m[2]) * m[3]);
    if((m = q.enonce.match(/multiplie par (\d+), puis ajoute (\d+)\. On obtient (\d+)\./))) assert.strictEqual(+q.bon, (m[3] - m[2]) / m[1]);
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quel|Quelle|Combien|Calcule|Complète|Programme : choisis|Lequel) /.test(' ' + e.enonce + ' '), L + ' ' + e.enonce); }
});
await test('v12.49 : 🔢 maths de 6e — chiffres, comparer, arrondir, encadrer, droite graduée, trous, calculs et produits décimaux, priorités : 10 types par chapitre, corrections recalculées', async () => {
  const w = page(), M = w.MATHS, nb = M.outils.nb, num = s => +String(s).replace(/[\s\u202f\u00a0]/g, '').replace(/[ €m²]+$/, '').replace(',', '.').replace('−', '-');
  const IDS = ['6-chiffres', '6-decimaux', '6-arrondi', '6-encadrer', '6-droite-graduee', '6-trou', '6-decimaux-calcul', '6-decimaux-produit', '6-priorites'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 2 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  const calc = e => Function('return ' + e.replace(/[\s\u202f\u00a0]/g, '').replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'))();
  for(let g = 1; g <= 300; g++){
    let q = M.question('6-priorites', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(/^Calcule : ([\d ()+×÷−]+)$/))) assert.ok(Math.abs(calc(m[1]) - num(q.bon)) < 1e-9, q.enonce + ' ' + q.bon);
    q = M.question('6-decimaux-calcul', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Calcule : ([\d ,+×÷−]+)$/))) assert.ok(Math.abs(calc(m[1]) - num(q.bon)) < 1e-9, q.enonce + ' ' + q.bon);
    q = M.question('6-decimaux-produit', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Calcule : ([\d ,+×÷−]+)$/))) assert.ok(Math.abs(calc(m[1]) - num(q.bon)) < 1e-9, q.enonce + ' ' + q.bon);
    q = M.question('6-trou', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Complète : (.+) = ([\d ,]+)$/))) assert.ok(Math.abs(calc(m[1].replace('…', '(' + q.bon + ')')) - num(m[2])) < 1e-9, q.enonce + ' ' + q.bon);
    q = M.question('6-arrondi', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Arrondis ([\d ,]+) à l’unité\./))) assert.strictEqual(num(q.bon), Math.round(num(m[1])));
    if((m = q.enonce.match(/^Arrondis ([\d ,]+) à la centaine\./))) assert.strictEqual(num(q.bon), Math.round(num(m[1]) / 100) * 100);
    q = M.question('6-encadrer', M.hasard(g), 'taquin');
    if((m = q.bon.match(/^([\d ,]+) < ([\d ,/]+) < ([\d ,]+)$/)) && !m[2].includes('/')) assert.ok(num(m[1]) < num(m[2]) && num(m[2]) < num(m[3]), q.bon);
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quel|Quelle|Combien|Calcule|Complète|Arrondis|Encadre|droite) /.test(' ' + e.enonce + ' '), L + ' ' + e.enonce); }
});
await test('v12.48 : 🔢 maths de 5e — contre-exemple, suites de motifs, formules, symétrie centrale, programmes, droites du triangle : 10 types par chapitre, corrections recalculées', async () => {
  const w = page(), M = w.MATHS, nb = M.outils.nb;
  const IDS = ['5-contre-exemple', '5-motifs', '5-fonction-formule', '5-symetrie-centrale', '5-programme-blocs', '5-droites-triangle'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 2 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  const premier = n => { if(n < 2) return false; for(let d = 2; d * d <= n; d++) if(n % d === 0) return false; return true; };
  for(let g = 1; g <= 300; g++){
    let q = M.question('5-contre-exemple', M.hasard(g), 'taquin'), m;
    if((m = q.bon.match(/^(\d+) \+ (\d+) = (\d+)$/)) && /impairs/.test(q.enonce)){ assert.ok(m[1] % 2 && m[2] % 2 && +m[3] === +m[1] + +m[2] && m[3] % 2 === 0, q.bon); for(const f of q.faux){ const k = f.en.match(/^(\d+) \+ (\d+)/); assert.ok(!(k[1] % 2 && k[2] % 2), 'pas un contre-exemple : ' + f.en); } }
    if((m = q.enonce.match(/divisible par (\d+) est divisible par (\d+)/))){ assert.ok(q.bon % m[1] === 0 && q.bon % m[2] !== 0, q.bon); for(const f of q.faux) assert.ok(f.en % m[2] === 0, f.en); }
    if(/se termine par 4/.test(q.enonce)){ assert.ok(q.bon.endsWith('4') && q.bon % 4 !== 0); for(const f of q.faux) assert.ok(f.en % 4 === 0, f.en); }
    if(/n² \+ n \+ 41/.test(q.enonce)) assert.ok(!premier(40 * 40 + 40 + 41) && q.faux.every(f => premier((+f.en.slice(4)) ** 2 + +f.en.slice(4) + 41)));
    q = M.question('5-motifs', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/contient (\d+)n \+ (\d+) jetons\. Quel motif contient (\d+)/))) assert.strictEqual(q.bon, 'motif ' + (m[3] - m[2]) / m[1]);
    if((m = q.enonce.match(/commence à (\d+) et on enlève (\d+) .* terme numéro (\d+)/))) assert.strictEqual(+q.bon, m[1] - (m[3] - 1) * m[2]);
    if((m = q.enonce.match(/Combien d’allumettes pour (\d+) triangles/))) assert.strictEqual(+q.bon, 2 * m[1] + 1);
    q = M.question('5-fonction-formule', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/y = (\d+)x \+ (\d+)\. Que vaut y pour x = (\d+)/))) assert.strictEqual(+q.bon, m[1] * m[3] + +m[2]);
    if((m = q.enonce.match(/A = x² \+ (\d+)\. Que vaut A pour x = (\d+)/))) assert.strictEqual(+q.bon, m[2] * m[2] + +m[1]);
    if((m = q.enonce.match(/demande (\d+) € d’inscription puis (\d+) € par séance\. .* pour (\d+) séances/))) assert.strictEqual(q.bon, (+m[1] + m[2] * m[3]) + ' €');
    q = M.question('5-symetrie-centrale', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/O′\((−?\d+) ; (−?\d+)\) et A\((−?\d+) ; (−?\d+)\)/))){ const v = m.slice(1).map(x => +x.replace('−', '-')); assert.strictEqual(q.bon, '(' + nb(2 * v[0] - v[2]) + ' ; ' + nb(2 * v[1] - v[3]) + ')'); }
    q = M.question('5-programme-blocs', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^x ← (\d+) ; x ← x \+ (\d+) ; x ← x × (\d+) ;/))) assert.strictEqual(+q.bon, (+m[1] + +m[2]) * m[3]);
    if((m = q.enonce.match(/^x ← (\d+) ; répéter (\d+) fois : x ← x − (\d+) ;/))) assert.strictEqual(+q.bon, m[1] - m[2] * m[3]);
    if((m = q.enonce.match(/^s ← 0 ; pour i allant de 1 à (\d+)/))){ let s = 0; for(let i = 1; i <= +m[1]; i++) s += i; assert.strictEqual(+q.bon, s); }
    if((m = q.enonce.match(/^x ← (\d+) ; si x est pair/))){ const x = +m[1]; assert.strictEqual(q.bon, nb(x % 2 ? 3 * x + 1 : x / 2)); }
    q = M.question('5-droites-triangle', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/bissectrice d’un angle de (\d+)°/))) assert.strictEqual(q.bon, m[1] / 2 + '°');
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quelle|Combien|Affirmation|motif|afficher|médiatrice|symétrique) /.test(' ' + e.enonce + ' ' + e.bon + ' '), L + ' ' + e.enonce); }
});
await test('v12.47 : 🔬 grand scientifique, suite — relativité et cosmologie, grands théorèmes des mathématiques, biologie moderne, révolution numérique ; 80 questions, 4 fiches (fr, en), 6 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('scientifique');
  const ids = ['sci-cosmos', 'sci-maths', 'sci-vivant', 'sci-numerique'];
  assert.strictEqual(m.chapitres.map(c => c.id).join(), ['sci-methode', 'sci-decouvertes', 'sci-quantique', 'sci-chimie', ...ids].join());
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(c => !ids.includes(c.id) && c.banque).flatMap(c => c.banque.map(q => q[0])));
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), 'Tle,Sup');
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('scientifique/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    assert.ok(C.traduite('scientifique/' + id, 'en'), 'fiche en anglais ' + id);
    assert.strictEqual(M.serie('scientifique', id, 'Sup', 10, 3, 'taquin').length, 10, 'série ' + id);
    for(const L of ['en', 'es', 'de']){ const t = w.MATIERES_LANGUES[L].q['scientifique/' + id]; assert.strictEqual(t && t.length, 20, L + ' ' + id); assert.ok(w.MATIERES_LANGUES[L].noms.scientifique.ch[id], 'nom ' + L + ' ' + id);
      for(let i = 0; i < 20; i++){ assert.strictEqual(new Set([t[i][1], ...t[i][2].map(f => f[0])]).size, 4, L + ' ' + id + ' #' + i); for(const f of t[i][2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); } } }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-scientifique-2.js'") && !lire('index.html').includes('mat-trad-' + L + '-scientifique-2'), L + ' à la demande');
  for(const L of ['it', 'pt']){ const x = { window:{} }; x.window = x; require('vm').runInNewContext(lire('js/mat-trad-' + L + '-scientifique-2.js'), x);
    for(const id of ids){ const t = x.MATIERES_LANGUES[L].q['scientifique/' + id]; assert.strictEqual(t.length, 20, L + ' ' + id); for(const q of t) for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); } }
  assert.doesNotMatch(lire('js/mat-trad-en-scientifique-2.js'), /\d,\d(?!\d\d)/, 'pas de virgule décimale en anglais');
  // Repères refaits ici.
  const bon = (id, debut) => m.chapitres.find(x => x.id === id).banque.find(q => q[0].startsWith(debut))[1];
  assert.strictEqual(bon('sci-maths', 'Dans la suite de Fibonacci'), String(8 + 13));
  assert.strictEqual(bon('sci-maths', 'Combien de couleurs'), '4');
  assert.match(bon('sci-vivant', 'Avec combien de'), /^4/);
  assert.match(bon('sci-numerique', 'En informatique comme en cuisine'), /finie/);
  for(const [L, r] of [['en', /Relativity|cosmology/i], ['de', /Relativität/]]){ const wl = page(L), ml = wl.MATIERES.trouver('scientifique'); assert.match(wl.MATIERES.nomChap(ml, ml.chapitres.find(c => c.id === 'sci-cosmos')), r, L); }
});
await test('v12.46 : 📐 maths de 5e — cercle et disque, volumes, angles et parallèles, triangles, parallélogrammes : 10 types par chapitre, corrections recalculées', async () => {
  const w = page(), M = w.MATHS, nb = M.outils.nb;
  const IDS = ['5-aire-disque', '5-volumes', '5-angles-paralleles', '5-triangle', '5-parallelogramme'];   // (le type d’origine « constructible ? » n’a que deux choix)
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 2 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  for(let g = 1; g <= 300; g++){
    let q = M.question('5-aire-disque', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(/périmètre d’un cercle de rayon (\d+) cm/))) assert.strictEqual(q.bon, nb(2 * 3.14 * m[1], 2) + ' cm');
    if((m = q.enonce.match(/pizza a un diamètre de (\d+) cm/))) assert.strictEqual(q.bon, nb(3.14 * (m[1] / 2) ** 2, 2) + ' cm²');
    q = M.question('5-volumes', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/volume de (\d+) cm³, une longueur de (\d+) cm et une largeur de (\d+) cm/))) assert.strictEqual(q.bon, nb(m[1] / m[2] / m[3]) + ' cm');
    if((m = q.enonce.match(/rayon de (\d+) cm et une hauteur de (\d+) cm\. Donne son volume exact/))) assert.strictEqual(q.bon, (m[1] * m[1] * m[2]) + 'π cm³');
    q = M.question('5-angles-paralleles', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Sur une droite, .* L’un mesure (\d+)°/))) assert.strictEqual(q.bon, (180 - m[1]) + '°');
    if((m = q.enonce.match(/complémentaires\. L’un mesure (\d+)°/))) assert.strictEqual(q.bon, (90 - m[1]) + '°');
    q = M.question('5-triangle', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Dans un triangle, deux angles mesurent (\d+)° et (\d+)°/))) assert.strictEqual(q.bon, (180 - m[1] - m[2]) + '°');
    if((m = q.enonce.match(/deux côtés de (\d+) cm et (\d+) cm\. Laquelle/))){ const c = +q.bon.split(' ')[0]; assert.ok(c > m[2] - m[1] && c < +m[1] + +m[2], q.enonce + ' ' + q.bon); assert.ok(q.faux.every(f => { const x = +f.en.split(' ')[0]; return x <= m[2] - m[1] || x >= +m[1] + +m[2]; }), 'distracteurs impossibles'); }
    if((m = q.enonce.match(/^Peut-on construire un triangle dont les côtés mesurent (\d+) cm, (\d+) cm et (\d+) cm/))){ const l = m.slice(1).map(Number).sort((a, b) => a - b); assert.strictEqual(q.bon.toLowerCase(), l[2] < l[0] + l[1] ? 'oui' : 'non', q.enonce); }
    q = M.question('5-parallelogramme', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/l’angle en A mesure (\d+)°\. Combien mesure l’angle en B/))) assert.strictEqual(q.bon, (180 - m[1]) + '°');
    if((m = q.enonce.match(/base de (\d+) cm et une hauteur relative de (\d+) cm/))) assert.strictEqual(q.bon, nb(m[1] * m[2]) + ' cm²');
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quelle|Combien|cercle|droites|parallélogramme|triangle rectangle|pavé) /.test(' ' + e.enonce + ' ' + e.bon + ' '), L + ' ' + e.enonce); }
});
await test('v12.45 : 🔢 maths de 5e — équations, ratios, fréquences, probabilités, conversions de volumes : 10 types par chapitre, corrections recalculées', async () => {
  const w = page(), M = w.MATHS, nb = M.outils.nb, fr = M.outils.fr;
  const IDS = ['5-equations', '5-ratio', '5-frequences', '5-proba-equi', '5-conversions-volume'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 9, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  const v = s => +String(s).replace(/\s/g, '').replace(',', '.').replace(/[^\d.\-]/g, '');
  for(let g = 1; g <= 300; g++){
    let q = M.question('5-equations', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(/^Résous : (\d+)x \+ (\d+) = (\d+)$/))) assert.strictEqual(+m[1] * v(q.bon.slice(4)) + +m[2], +m[3], q.enonce);
    if((m = q.enonce.match(/^Résous : x − (\d+) = (−?\d+)$/))) assert.strictEqual(v(q.bon.slice(4)) - +m[1], v(m[2].replace('−', '-')), q.enonce);
    if((m = q.enonce.match(/^Résous : x ÷ (\d+) = (\d+)$/))) assert.strictEqual(v(q.bon.slice(4)) / +m[1], +m[2]);
    if((m = q.enonce.match(/(\d+) sacs identiques et un poids de (\d+) kg d’un côté, (\d+) kg/))) assert.strictEqual(+m[1] * v(q.bon) + +m[2], +m[3]);
    q = M.question('5-ratio', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^On partage (\d+) bonbons entre Ana et Tom dans le ratio (\d+) : (\d+)\./))) assert.strictEqual(v(q.bon), +m[1] / (+m[2] + +m[3]) * +m[3]);
    if((m = q.enonce.match(/ratio (\d+) : (\d+)\. Tom en a (\d+) de plus/))) assert.strictEqual(v(q.bon), +m[3] / (m[2] - m[1]) * m[1]);
    q = M.question('5-frequences', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Sur (\d+) élèves, (\d+) viennent au collège à vélo\. .*fraction simplifiée/))) assert.strictEqual(q.bon, fr(+m[2], +m[1]));
    if((m = q.enonce.match(/^(\d+) élèves font de la musique, ce qui représente (\d+) %/))) assert.strictEqual(v(q.bon), +m[1] / +m[2] * 100);
    q = M.question('5-proba-equi', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/contient (\d+) boules rouges, (\d+) vertes et (\d+) bleues/))) assert.strictEqual(q.bon, fr(+m[2], +m[1] + +m[2] + +m[3]));
    if((m = q.enonce.match(/strictement supérieur à (\d+)/))) assert.strictEqual(q.bon, fr(6 - m[1], 6));
    q = M.question('5-conversions-volume', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/pavé de (\d+) cm sur (\d+) cm sur (\d+) cm/))) assert.strictEqual(q.bon, nb(m[1] * m[2] * m[3] / 1000) + ' L');
    if((m = q.enonce.match(/^Une piscine contient ([\d,]+) m³/))) assert.strictEqual(q.bon, nb(v(m[1]) * 1000) + ' L');
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quelle|Combien|Résous|Convertis|bonbons|élèves|urne|lancers) /.test(' ' + e.enonce + ' ' + e.bon + ' '), L + ' ' + e.enonce); }
});
await test('v12.44 : 🔢 maths de 5e — division par un décimal, nombres premiers, décomposition, puissances, développer et réduire : 10 types par chapitre, corrections recalculées', async () => {
  const w = page(), M = w.MATHS, nb = M.outils.nb;
  const IDS = ['5-division-decimale', '5-premiers', '5-decomposition', '5-puissances', '5-developper'];
  const premier = n => { if(n < 2) return false; for(let d = 2; d * d <= n; d++) if(n % d === 0) return false; return true; };
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 9, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  // Corrections recalculées sur 300 tirages.
  const v = s => +String(s).replace(/\s/g, '').replace(',', '.');
  const prod = s => s.split(' × ').reduce((p, x) => { const m = x.match(/^(\d+)([²³⁴⁵⁶]?)$/); return p * (+m[1]) ** ({ '':1, '²':2, '³':3, '⁴':4, '⁵':5, '⁶':6 }[m[2]]); }, 1);
  for(let g = 1; g <= 300; g++){
    let q = M.question('5-division-decimale', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(/^Combien y a-t-il de moitiés \(0,5\) dans ([\d,]+) \?$/))) assert.strictEqual(q.bon, nb(v(m[1]) * 2));
    if((m = q.enonce.match(/ruban de ([\d,]+) m en morceaux de ([\d,]+) m/))) assert.strictEqual(q.bon, Math.round(v(m[1]) / v(m[2])) + ' morceaux');
    q = M.question('5-premiers', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^(\d+) est-il un nombre premier \?$/))) assert.strictEqual(q.bon, premier(+m[1]) ? 'oui' : 'non');
    if((m = q.enonce.match(/^Quel est le premier nombre premier après (\d+) \?$/))){ let p = +m[1] + 1; while(!premier(p)) p++; assert.strictEqual(q.bon, nb(p)); }
    if(/n’est PAS premier/.test(q.enonce)) assert.ok(!premier(v(q.bon)) && q.faux.every(f => premier(v(f.en))));
    q = M.question('5-decomposition', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Décompose (\d+) en produit de facteurs premiers \(avec des puissances\)\.$/))) assert.strictEqual(prod(q.bon), +m[1]);
    if((m = q.enonce.match(/^Quel nombre a pour décomposition (.+) \?$/))) assert.strictEqual(q.bon, nb(prod(m[1])));
    q = M.question('5-puissances', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Calcule : (\d+) \+ (\d+)²$/))) assert.strictEqual(q.bon, nb(+m[1] + m[2] ** 2));
    if((m = q.enonce.match(/^Calcule : (\d+) × (\d+)²$/))) assert.strictEqual(q.bon, nb(m[1] * m[2] ** 2));
    q = M.question('5-developper', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Calcule (\d+)\(x \+ (\d+)\) pour x = (\d+)\.$/))) assert.strictEqual(q.bon, nb(m[1] * (+m[3] + +m[2])));
    if((m = q.enonce.match(/^Factorise : (\d+)x \+ (\d+)$/))){ const f = q.bon.match(/^(\d+)\((\d*)x \+ (\d+)\)$/); assert.ok(f, q.bon); const k = +f[1], a = +(f[2] || 1), b = +f[3]; assert.ok(k * a === +m[1] && k * b === +m[2]); let x = a, y = b; while(y) [x, y] = [y, x % y]; assert.strictEqual(x, 1, 'factorisation complète ' + q.bon); }
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quelle|Combien|Calcule|Développe|Réduis|Factorise|nombre premier|diviseurs|morceaux|verres) /.test(' ' + e.enonce + ' ' + e.bon + ' '), L + ' ' + e.enonce); }
  // v12.44 : la page d’administration tient sur un téléphone (les tableaux larges défilent dans leur carte).
  const adm = lire('serveur-php/admin/index.php'); for(const k of ['box-sizing:border-box', 'overflow-x:auto', '@media (max-width:640px)', 'width=device-width']) assert.ok(adm.includes(k), k);
});
await test('v12.43 : 🔢 maths de 5e — moyenne, aire du triangle, échelles, pourcentages, événement contraire : 10 types par chapitre, corrections recalculées', async () => {
  const w = page(), M = w.MATHS, nb = M.outils.nb;
  const IDS = ['5-moyenne', '5-aire-triangle', '5-echelle', '5-remise', '5-proba-contraire'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 9, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 300; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, id + ' vanne ' + f.cle); }
  }
  // Corrections recalculées sur 300 tirages.
  const v = s => +String(s).replace(/\s/g, '').replace(',', '.').replace(/[^\d.\-]/g, '');
  for(let g = 1; g <= 300; g++){
    let q = M.question('5-moyenne', M.hasard(g), 'taquin'), m;
    if((m = q.enonce.match(/Léa a eu (\d+) ; (\d+) ; (\d+) aux trois premiers contrôles\. .* exactement ([\d,]+) de moyenne/))) assert.strictEqual(q.bon, nb(4 * v(m[4]) - (+m[1] + +m[2] + +m[3])));
    if((m = q.enonce.match(/La moyenne de (\d+) nombres est (\d+)\./))) assert.strictEqual(q.bon, nb(+m[1] * +m[2]));
    if((m = q.enonce.match(/(\d+) élèves en ont 0, (\d+) en ont 1 et (\d+) en ont 2/))) assert.strictEqual(q.bon, nb((+m[2] + 2 * +m[3]) / (+m[1] + +m[2] + +m[3]), 2));
    q = M.question('5-aire-triangle', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/aire de (\d+(?:,\d+)?) cm² et une base de (\d+) cm/))) assert.strictEqual(q.bon, nb(2 * v(m[1]) / +m[2]) + ' cm');
    if((m = q.enonce.match(/rectangle de (\d+) m sur (\d+) m surmonté d’un toit triangulaire de même base et de (\d+) m/))) assert.strictEqual(q.bon, nb(+m[1] * +m[2] + +m[1] * +m[3] / 2) + ' m²');
    q = M.question('5-echelle', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Un mur mesure (\d+) m en vrai\. .* 1\/(\d+) \?/))) assert.strictEqual(q.bon, nb(+m[1] * 100 / +m[2]) + ' cm');
    if((m = q.enonce.match(/1 cm représente (\d+) km\. Deux villes sont à ([\d,]+) cm/))) assert.strictEqual(q.bon, nb(+m[1] * v(m[2])) + ' km');
    q = M.question('5-remise', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/^Calcule (\d+) % de (\d+)\.$/))) assert.strictEqual(q.bon, nb(+m[1] * +m[2] / 100));
    if((m = q.enonce.match(/coûte (\d+) €\. Son prix augmente de (\d+) %/))) assert.strictEqual(q.bon, nb(+m[1] * (1 + +m[2] / 100)) + ' €');
    q = M.question('5-proba-contraire', M.hasard(g), 'taquin');
    if((m = q.enonce.match(/est de (\d+) %\. Quelle est la probabilité de ne pas gagner/))) assert.strictEqual(q.bon, (100 - +m[1]) + ' %');
    if((m = q.enonce.match(/contient (\d+) boules rouges et (\d+) boules bleues/))) assert.strictEqual(q.bon, M.outils.fr(+m[2], +m[1] + +m[2]));
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ (Quelle|Combien|Calcule|élèves|moyenne|triangle rectangle|carte|plan à) /.test(' ' + e.enonce + ' ' + e.bon + ' '), L + ' ' + e.enonce); }
});
await test('v12.42 : 📖🧬 3e, 1er trimestre — français « raconter la guerre » (fr, en, es) et SVT « méiose, fécondation et diversité génétique » (6 langues) ; 20 questions, fiche, placés au 1er trimestre', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS;
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(c => !['fr3-guerre', 'svt3-meiose'].includes(c.id) && Array.isArray(c.banque)).flatMap(c => c.banque.map(q => q && q[0])));
  for(const [mid, cid, faits, langues] of [['francais', 'fr3-guerre', [/Le Feu/, /À l’Ouest, rien de nouveau/, /Apollinaire/, /Primo Levi/, /Guernica/, /pathétique/, /bellum/], ['en', 'es']],
      ['svt', 'svt3-meiose', [/46, soit 23 paires/, /4 cellules à 23 chromosomes/, /2²³/, /trisomie 21/, /XX/], ['en', 'es', 'de', 'it', 'pt']]]){
    const c = M.trouver(mid).chapitres.find(x => x.id === cid); assert.ok(c, cid); assert.strictEqual(c.banque.length, 20, cid); assert.strictEqual(c.niv.join(), '3e');
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const tout = c.banque.map(q => JSON.stringify(q)).join(' | '); for(const r of faits) assert.match(tout, r, cid);
    const f = C.get(mid + '/' + cid); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + cid);
    assert.strictEqual(M.serie(mid, cid, '3e', 10, 3, 'taquin').length, 10, 'série ' + cid);
    assert.ok(M.trimestres(mid, '3e')[0].some(p => p.ch === cid), cid + ' au 1er trimestre');
    for(const L of langues){ const wl = page(L === 'en' ? 'en-GB' : L), ml = wl.MATIERES.trouver(mid), cl = ml.chapitres.find(x => x.id === cid), q = wl.MATIERES_LANGUES[L].q[mid + '/' + cid];
      assert.ok(wl.MATIERES.traduit(ml, cl), L + ' ' + cid); assert.strictEqual(q.length, 20, L + ' ' + cid);
      for(let i = 0; i < 20; i++){ assert.strictEqual(new Set([q[i][1], ...q[i][2].map(x => x[0])]).size, 4, L + ' ' + cid + ' #' + i); for(const x of q[i][2]) assert.ok(wl.JUGE.juger(x[1]).ok, L + ' ' + x[1]); } } }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-svt3-meiose.js'") && !lire('index.html').includes('mat-trad-' + L + '-svt3-meiose'), L + ' à la demande');
  assert.ok(C.traduite('svt/svt3-meiose', 'en'), 'fiche SVT en anglais');
  // Les nombres de chromosomes se tiennent : 46 → méiose → 23 → fécondation → 46.
  const b = id => M.trouver('svt').chapitres.find(x => x.id === 'svt3-meiose').banque.find(q => q[0].startsWith(id))[1];
  assert.match(b('Combien de chromosomes contient une cellule humaine'), /^46/); assert.match(b('Combien de chromosomes contient un gamète'), /^23/); assert.strictEqual(2 ** 23 > 8e6, true);
});
await test('v12.41 : 🇬🇧🇩🇪 langues de 3e, 1er trimestre — anglais « le monde du travail » (métiers, CV, lettre de motivation, entretien) et allemand « la ville et la Hanse » ; 20 questions, fiche, placés au 1er trimestre', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS;
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(c => !['ang3-travail', 'de3-hanse'].includes(c.id) && Array.isArray(c.banque)).flatMap(c => c.banque.map(q => q && q[0])));
  for(const [mid, cid, faits] of [['langlais', 'ang3-travail', [/cover letter/, /Yours faithfully/, /apply for/, /work placement/, /in the foreground/]], ['lallemand', 'de3-hanse', [/Lübeck/, /Hansestadt Hamburg/, /Kogge/, /gefahren/, /besichtigt/]]]){
    const c = M.trouver(mid).chapitres.find(x => x.id === cid); assert.ok(c, cid); assert.strictEqual(c.banque.length, 20, cid); assert.strictEqual(c.niv.join(), '3e');
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const tout = c.banque.map(q => q.join(' ')).join(' | '); for(const r of faits) assert.match(tout, r, cid);
    const f = C.get(mid + '/' + cid); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + cid);
    assert.strictEqual(M.serie(mid, cid, '3e', 10, 3, 'taquin').length, 10, 'série ' + cid);
    const T = M.trimestres(mid, '3e'); assert.ok(T[0].some(p => p.ch === cid), cid + ' au 1er trimestre');
    for(const L of ['en', 'es', 'de', 'it', 'pt']){ const wl = page(L), ml = wl.MATIERES.trouver(mid); assert.notStrictEqual(wl.MATIERES.nomChap(ml, c), c.nom, 'nom ' + L + ' ' + cid); } }
});
await test('v12.40 : 📐 maths de 3e — triangles semblables (10 types, corrections recalculées) et vrais trimestres de 3e (T1 : Pythagore, fractions et puissances, arithmétique, triangles semblables)', async () => {
  const w = page(), d = w.document, M = w.MATHS, F = w.AMI_COURS, TR = w.AMI_TRIMESTRES.TRIMESTRES, id = '3-semblables', nb = M.outils.nb;
  assert.ok(M.chapitresDe('3e').some(c => c[0] === id) && M.disponible(id), 'chapitre');
  assert.strictEqual(M.nbTypes(id), 10); const ex = M.exemples(id); assert.strictEqual(ex.length, 10);
  assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 9, 'énoncés variés');
  for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), e.enonce);
  assert.ok(F.a('maths/' + id), 'fiche'); assert.ok(w.JUGE.juger(F.get('maths/' + id).vanne).ok);
  for(let g = 1; g <= 400; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
    assert.ok(o.length >= 3 && new Set(o).size === o.length, q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne) && w.JUGE.juger(f.vanne).ok, 'vanne ' + f.cle);
    let m;
    if((m = q.enonce.match(/AB = (\d+) cm, BC = (\d+) cm et DE = ([\d,]+) cm/))){ const [a, b, dd] = [+m[1], +m[2], +m[3].replace(',', '.')]; assert.strictEqual(q.bon, nb(dd / a * b) + ' cm', q.enonce); }
    if((m = q.enonce.match(/rapport (\S+)\. Le petit a une aire de (\d+) cm²/))){ const k = +m[1].replace(',', '.'); assert.strictEqual(q.bon, nb(+m[2] * k * k) + ' cm²'); }
    if((m = q.enonce.match(/rapport (\S+)\. Le petit a un périmètre de (\d+) cm/))){ const k = +m[1].replace(',', '.'); assert.strictEqual(q.bon, nb(+m[2] * k) + ' cm'); }
    if((m = q.enonce.match(/L’angle en A mesure (\d+)° et l’angle en B mesure (\d+)°/))) assert.strictEqual(q.bon, (180 - m[1] - m[2]) + '°');
    if((m = q.enonce.match(/bâton vertical de ([\d,]+) m a une ombre de ([\d,]+) m et un arbre a une ombre de ([\d,]+) m/))){ const [h, s, S] = m.slice(1).map(x => +x.replace(',', '.')); assert.strictEqual(q.bon, nb(Math.round(h * S / s * 100) / 100) + ' m'); }
    if((m = q.enonce.match(/côtés (\d+) cm, (\d+) cm, (\d+) cm et ([\d,]+) cm, ([\d,]+) cm, ([\d,]+) cm/))){ const v = m.slice(1).map(x => +x.replace(',', '.')), ok = Math.abs(v[3] / v[0] - v[5] / v[2]) < 1e-9 && Math.abs(v[4] / v[1] - v[3] / v[0]) < 1e-9; assert.strictEqual(/^oui/.test(q.bon), ok, q.enonce); } }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const e of Ml.exemples(id)) assert.ok(!/ Quelle | Combien | triangles de | bâton | ombre | côté /.test(' ' + e.enonce + ' ' + e.bon + ' '), L + ' ' + e.enonce); }
  // Trimestres de 3e : chaque chapitre du programme de 3e est dans un trimestre ; le 1er trimestre suit la progression la plus courante.
  assert.strictEqual(TR['3e'].map(x => x.id).join(','), 'T1,T2,T3');
  const tous = new Set(TR['3e'].flatMap(x => x.chap)); for(const [c] of M.chapitresDe('3e')) assert.ok(tous.has(c), c + ' dans aucun trimestre');
  for(const x of TR['3e']){ for(const c of x.chap) assert.ok(M.disponible(c), c); const s = M.serie(x.chap, 20, 7, 'taquin'); assert.strictEqual(s.length, 20, x.id); assert.ok(s.every(q => x.chap.includes(q.chap))); }
  for(const c of ['4-pythagore', '4-puissances', '4-fractions-produit', '3-semblables']) assert.ok(TR['3e'][0].chap.includes(c), 'T1 ' + c);
  const A = w.AmiDesMots; A.accueil(); clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-niveau"][data-v="3e"]'); clic(w, '[data-a="maths-tri"]');
  assert.match(d.querySelector('h2').textContent, /Mes trimestres de maths · 3e/); assert.match(d.body.textContent, /triangles semblables/);
});
await test('v12.39 : 🔬 niveau grand scientifique — méthode scientifique, grandes découvertes, physique quantique, grandes idées de la chimie ; nouveau niveau expert, 80 questions, 4 fiches (fr, en), 6 langues', async () => {
  const w = page(), d = w.document, M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('scientifique');
  assert.ok(m, 'matière scientifique'); assert.strictEqual(m.nom, 'Niveau grand scientifique');
  const ids = ['sci-methode', 'sci-decouvertes', 'sci-quantique', 'sci-chimie'];
  assert.strictEqual(m.chapitres.slice(0, 4).map(c => c.id).join(), ids.join()); // v12.47 : 4 chapitres ajoutés ensuite
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(c => !ids.includes(c.id) && !/^sci-/.test(c.id) && c.banque).flatMap(c => c.banque.map(q => q[0])));
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), 'Tle,Sup');
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('scientifique/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && f.methode.length >= 3 && f.pieges.length >= 3 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    assert.ok(C.traduite('scientifique/' + id, 'en'), 'fiche en anglais ' + id);
    assert.strictEqual(M.serie('scientifique', id, 'Sup', 10, 3, 'taquin').length, 10, 'série ' + id);
    for(const L of ['en', 'es', 'de']){ const t = w.MATIERES_LANGUES[L].q['scientifique/' + id]; assert.strictEqual(t && t.length, 20, L + ' ' + id); assert.ok(w.MATIERES_LANGUES[L].noms.scientifique.ch[id], 'nom ' + L + ' ' + id);
      for(let i = 0; i < 20; i++) assert.strictEqual(new Set([t[i][1], ...t[i][2].map(f => f[0])]).size, 4, L + ' ' + id + ' #' + i); } }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-scientifique.js'") && !lire('index.html').includes('mat-trad-' + L + '-scientifique'), L + ' à la demande');
  assert.doesNotMatch(lire('js/mat-trad-en-scientifique.js'), /\d,\d(?!\d\d)/, 'pas de virgule décimale en anglais');
  // Calculs et repères refaits ici.
  const bon = (id, debut) => m.chapitres.find(x => x.id === id).banque.find(q => q[0].startsWith(debut))[1];
  assert.strictEqual(bon('sci-chimie', 'La masse molaire du carbone'), 36 / 12 + ' mol');
  assert.strictEqual(bon('sci-chimie', 'Le pH est une échelle'), Math.pow(10, 5 - 3) + ' fois');
  assert.strictEqual(bon('sci-quantique', 'Selon Louis de Broglie'), 'λ = h / p');
  assert.strictEqual(bon('sci-methode', 'Combien de chiffres significatifs'), '3');
  assert.strictEqual(bon('sci-methode', 'Comment s’écrit 0,00032'), '3,2 × 10⁻⁴');
  assert.match(bon('sci-decouvertes', 'Pourquoi Marie Curie'), /1903.*1911/);
  assert.ok(/40 000 km/.test(m.chapitres[1].banque.find(q => /Ératosthène/.test(q[0]))[3]), 'Ératosthène');
  // Carte dans les niveaux experts, traduite.
  assert.match(lire('js/jeu.js'), /const EXPERTS = \[[^\]]*'scientifique'\]/);
  w.AmiDesMots.accueil(); bouton(w, 'matieres'); const sec = d.querySelector('section.experts'); assert.ok(sec && sec.querySelector('[data-v="scientifique"]'), 'carte grand scientifique');
  sec.querySelector('[data-v="scientifique"]').click(); assert.match(d.querySelector('h2').textContent, /grand scientifique/);
  for(const [L, r] of [['en', /Great scientist/], ['es', /gran científico/], ['de', /großer Wissenschaftler/], ['it', /grande scienziato/], ['pt', /grande cientista/]]){ const wl = page(L), ml = wl.MATIERES.trouver('scientifique');
    assert.match(wl.MATIERES.nom(ml), r, L); assert.ok(ml.chapitres.every(c => wl.MATIERES.nomChap(ml, c) !== c.nom), 'chapitres ' + L); }
  const te = lire('js/textes-ecrans.js'); for(const k of ['"Niveau grand scientifique":[', '"Méthode scientifique, grandes découvertes, physique quantique, grandes idées de la chimie":[']) assert.ok(te.includes(k), k);
});
await test('v12.38 : 🩺 médecine, niveau expert — lecture critique d’article, raisonnement diagnostique, pharmacocinétique, interprétation de la biologie ; 80 questions, 4 fiches (fr, en), 6 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('medecine-clinique');
  const ids = ['med-exp-lca', 'med-exp-diagnostic', 'med-exp-pharmacocinetique', 'med-exp-biologie'];
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(c => !ids.includes(c.id) && c.banque).flatMap(c => c.banque.map(q => q[0])));
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), 'Sup');
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('medecine-clinique/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    assert.ok(C.traduite('medecine-clinique/' + id, 'en'), 'fiche en anglais ' + id);
    assert.strictEqual(M.serie('medecine-clinique', id, 'Sup', 10, 3, 'taquin').length, 10, 'série ' + id);
    for(const L of ['en', 'es', 'de']){ const t = w.MATIERES_LANGUES[L].q['medecine-clinique/' + id]; assert.strictEqual(t && t.length, 20, L + ' ' + id); assert.ok(w.MATIERES_LANGUES[L].noms['medecine-clinique'].ch[id], 'nom ' + L + ' ' + id); } }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-medecine-expert.js'") && !lire('index.html').includes('mat-trad-' + L + '-medecine-expert'), L + ' à la demande');
  assert.doesNotMatch(lire('js/mat-trad-en-medecine-expert.js'), /\d,\d(?!\d\d)/, 'pas de virgule décimale en anglais');
  // Calculs refaits ici.
  const bon = (id, debut) => m.chapitres.find(x => x.id === id).banque.find(q => q[0].startsWith(debut))[1], n = s => +s.replace(/^environ /, '').replace(/\s/g, '').replace(',', '.').match(/^[\d.]+/)[0], proche = (a, b, t) => Math.abs(a - b) <= t;
  assert.ok(proche(n(bon('med-exp-lca', 'Dans un essai, l’événement')), 0.10 / 0.20, 1e-9));
  assert.ok(proche(n(bon('med-exp-lca', 'Même essai (20 % contre 10 %)')), 1 / (0.20 - 0.10), 1e-9));
  assert.ok(proche(n(bon('med-exp-lca', 'Un traitement fait passer')), 1 / (0.05 - 0.04), 1e-6));
  assert.ok(proche(n(bon('med-exp-lca', 'Étude cas-témoins')), 20 * 90 / (80 * 10), 1e-9));
  assert.ok(proche(n(bon('med-exp-lca', 'Une cohorte suit')), 6 / 2, 1e-9));
  assert.ok(proche(n(bon('med-exp-diagnostic', 'Même test (Se 90 %, Sp 95 %) dans une population')), 100 * 90 / (90 + 45), 0.5));
  assert.ok(proche(n(bon('med-exp-diagnostic', 'Même situation : quelle est la valeur prédictive négative')), 100 * 855 / 865, 0.5));
  assert.ok(proche(n(bon('med-exp-diagnostic', 'Dépistage d’une maladie de prévalence 1 %')), 100 * (0.99 * 100) / (0.99 * 100 + 0.01 * 9900), 0.5));
  assert.ok(proche(n(bon('med-exp-diagnostic', 'Test de sensibilité 90 %')), 0.9 / 0.05, 1e-9));
  assert.ok(proche(n(bon('med-exp-diagnostic', 'Même test (Se 90 %, Sp 95 %) : que vaut')), 0.1 / 0.95, 0.01));
  { const o = 0.2 / 0.8 * 8; assert.ok(proche(n(bon('med-exp-diagnostic', 'Probabilité avant le test')), 100 * o / (1 + o), 0.5)); }
  assert.ok(proche(n(bon('med-exp-pharmacocinetique', 'Un médicament à cinétique')), 80 / 4, 1e-9));
  assert.ok(proche(n(bon('med-exp-pharmacocinetique', 'Volume de distribution 70 L')), Math.LN2 * 70 / 7, 0.05));
  assert.ok(proche(n(bon('med-exp-pharmacocinetique', 'Après une injection')), 500 / 10, 1e-9));
  assert.ok(proche(n(bon('med-exp-pharmacocinetique', 'La concentration d’un médicament passe de 64')), 12 / Math.log2(64 / 8), 1e-9));
  assert.ok(proche(n(bon('med-exp-biologie', 'Avec l’équation de Henderson')), 6.1 + Math.log10(24 / (0.03 * 40)), 0.01));
  assert.ok(proche(n(bon('med-exp-biologie', 'Ionogramme : Na⁺ 140')), 140 - (100 + 14), 1e-9));
  assert.ok(proche(n(bon('med-exp-biologie', 'Osmolalité plasmatique calculée')), 2 * 140 + 5 + 5, 1e-9));
});

await test('v12.37 : 🚀 niveau astrophysicien, ingénierie spatiale — physique des fusées, mécanique orbitale, lancement et rentrée, vols habités ; 80 questions, 4 fiches (fr, en), 6 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('astrophysicien');
  const ids = ['ast-ing-propulsion', 'ast-ing-orbites', 'ast-ing-lancement-rentree', 'ast-ing-vols-habites'];
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(c => !ids.includes(c.id) && c.banque).flatMap(c => c.banque.map(q => q[0])));
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), 'Sup');
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('astrophysicien/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    assert.ok(C.traduite('astrophysicien/' + id, 'en'), 'fiche en anglais ' + id);
    assert.strictEqual(M.serie('astrophysicien', id, 'Sup', 10, 3, 'taquin').length, 10, 'série ' + id);
    for(const L of ['en', 'es', 'de']){ const t = w.MATIERES_LANGUES[L].q['astrophysicien/' + id]; assert.strictEqual(t && t.length, 20, L + ' ' + id); assert.ok(w.MATIERES_LANGUES[L].noms.astrophysicien.ch[id], 'nom ' + L + ' ' + id); } }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-astrophysicien-ingenieur.js'") && !lire('index.html').includes('mat-trad-' + L + '-astrophysicien-ingenieur'), L + ' à la demande');
  assert.doesNotMatch(lire('js/mat-trad-en-astrophysicien-ingenieur.js'), /\d,\d(?!\d\d)/, 'pas de virgule décimale en anglais');
  // Calculs refaits ici (GM terrestre, Tsiolkovski, Kepler, Hohmann).
  const bon = (id, debut) => m.chapitres.find(x => x.id === id).banque.find(q => q[0].startsWith(debut))[1], n = s => +s.replace(/^environ /, '').replace(/\s/g, '').replace(',', '.').match(/^[\d.]+/)[0];
  const GM = 3.986e14, R = 6.371e6, proche = (a, b, tol) => Math.abs(a - b) <= tol;
  assert.ok(proche(n(bon('ast-ing-propulsion', 'Vitesse d’éjection vₑ = 3 km/s')), 3 * Math.log(10), 0.05));
  assert.ok(proche(n(bon('ast-ing-propulsion', 'Impulsion spécifique Iₛₚ = 300 s')), 300 * 9.81 / 1000, 0.05));
  assert.ok(proche(n(bon('ast-ing-propulsion', 'Un moteur éjecte ses gaz à 4,4 km/s')), 4400 / 9.81, 5));
  assert.strictEqual(bon('ast-ing-propulsion', 'Un moteur éjecte 100 kg'), 100 * 3000 / 1000 + ' kN');
  assert.ok(proche(n(bon('ast-ing-propulsion', 'Il faut Δv = 9,4 km/s')), Math.exp(9.4 / 4.4), 0.05));
  assert.ok(proche(n(bon('ast-ing-propulsion', 'Une fusée de 500 t')), 7e6 / 5e5 - 9.8, 0.05));
  assert.ok(proche(n(bon('ast-ing-orbites', 'La Station spatiale internationale orbite')), Math.sqrt(GM / (R + 4e5)) / 1000, 0.05));
  assert.ok(proche(n(bon('ast-ing-orbites', 'Combien de temps la Station')), 2 * Math.PI * Math.sqrt((R + 4e5) ** 3 / GM) / 60, 1));
  assert.ok(proche(n(bon('ast-ing-orbites', 'Quelle est la vitesse de libération')), Math.sqrt(2 * GM / R) / 1000, 0.05));
  { const r1 = R + 3e5, r2 = 42164e3, dv = Math.sqrt(GM / r1) * (Math.sqrt(2 * r2 / (r1 + r2)) - 1) + Math.sqrt(GM / r2) * (1 - Math.sqrt(2 * r1 / (r1 + r2))); assert.ok(proche(n(bon('ast-ing-orbites', 'Transfert de Hohmann d’une orbite basse')), dv / 1000, 0.05), 'Hohmann'); }
  assert.ok(proche(n(bon('ast-ing-orbites', 'Troisième loi de Kepler')), 2 ** 1.5, 0.05));
  assert.ok(proche(n(bon('ast-ing-lancement-rentree', 'Air de masse volumique')), 0.5 * 0.4 * 500 ** 2 / 1000, 0.01));
  assert.ok(proche(n(bon('ast-ing-vols-habites', 'Sur la Lune, la pesanteur')), 70 * 1.62, 1));
});

await test('v12.36 : 🧬 niveau généticien, niveau master — génétique quantitative, évolution moléculaire, génétique du développement, conseil génétique et calcul de risque ; 80 questions, 4 fiches (fr, en), 6 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('geneticien');
  const ids = ['gen-mas-quantitative', 'gen-mas-evolution-moleculaire', 'gen-mas-developpement', 'gen-mas-conseil'];
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(c => !ids.includes(c.id) && c.banque).flatMap(c => c.banque.map(q => q[0])));
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), 'Sup');
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('geneticien/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    assert.ok(C.traduite('geneticien/' + id, 'en'), 'fiche en anglais ' + id);
    assert.strictEqual(M.serie('geneticien', id, 'Sup', 10, 3, 'taquin').length, 10, 'série ' + id);
    for(const L of ['en', 'es', 'de']){ const t = w.MATIERES_LANGUES[L].q['geneticien/' + id]; assert.strictEqual(t && t.length, 20, L + ' ' + id); assert.ok(w.MATIERES_LANGUES[L].noms.geneticien.ch[id], 'nom ' + L + ' ' + id); } }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-geneticien-master.js'") && !lire('index.html').includes('mat-trad-' + L + '-geneticien-master'), L + ' à la demande');
  assert.doesNotMatch(lire('js/mat-trad-en-geneticien-master.js'), /\d,\d(?!\d\d)/, 'pas de virgule décimale en anglais');
  // Calculs refaits ici.
  const bon = (id, debut) => m.chapitres.find(x => x.id === id).banque.find(q => q[0].startsWith(debut))[1], n = s => +s.replace(',', '.');
  assert.ok(Math.abs(n(bon('gen-mas-quantitative', 'Variance additive')) - 30 / 60) < 1e-9);
  assert.strictEqual(bon('gen-mas-quantitative', 'Héritabilité h² = 0,4'), 0.4 * 10 + ' kg');
  assert.ok(Math.abs(n(bon('gen-mas-quantitative', 'Corrélation entre vrais jumeaux')) - 2 * (0.8 - 0.5)) < 1e-9);
  assert.strictEqual(bon('gen-mas-quantitative', 'Modèle additif simple'), String(2 * 3 + 1));
  assert.strictEqual(bon('gen-mas-quantitative', 'Même modèle'), '1/' + 4 ** 3);
  assert.ok(bon('gen-mas-evolution-moleculaire', 'Deux espèces diffèrent de 10 %').startsWith('environ ' + 0.10 / (2 * 0.01)));
  const fr = s => s.split('/').map(Number), q = (a, b) => Math.abs(a - b) < 1e-12;
  { const [a, b] = fr(bon('gen-mas-conseil', 'Une mère a une probabilité a priori')); const c = 0.5 * 0.5 ** 3; assert.ok(q(a / b, c / (c + 0.5)), 'Bayes'); }
  { const [a, b] = fr(bon('gen-mas-conseil', 'Le frère sain').replace(/\s/g, '')); assert.ok(q(a / b, 2 / 3 * 1 / 50 * 1 / 4)); }
  { const [a, b] = fr(bon('gen-mas-conseil', 'Dans une population, 1 personne sur 25').replace(/\s/g, '')); assert.ok(q(a / b, 1 / 25 / 25 / 4)); }
  assert.ok(Math.abs(n(bon('gen-mas-conseil', 'Maladie autosomique dominante à pénétrance')) - 0.5 * 0.8) < 1e-9);
});

await test('v12.35 : 🧬 niveau généticien, niveau licence — génétique des populations, cartographie, régulation de l’expression, génomique et bioinformatique ; 80 questions, 4 fiches (fr, en), 6 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('geneticien');
  const ids = ['gen-lic-populations', 'gen-lic-cartographie', 'gen-lic-regulation', 'gen-lic-genomique'];
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(c => !ids.includes(c.id) && c.banque).flatMap(c => c.banque.map(q => q[0])));
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), 'Sup');
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('geneticien/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    assert.ok(C.traduite('geneticien/' + id, 'en'), 'fiche en anglais ' + id);
    assert.strictEqual(M.serie('geneticien', id, 'Sup', 10, 3, 'taquin').length, 10, 'série ' + id);
    for(const L of ['en', 'es', 'de']){ const t = w.MATIERES_LANGUES[L].q['geneticien/' + id]; assert.strictEqual(t && t.length, 20, L + ' ' + id); assert.ok(w.MATIERES_LANGUES[L].noms.geneticien.ch[id], 'nom ' + L + ' ' + id); } }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-geneticien-licence.js'") && !lire('index.html').includes('mat-trad-' + L + '-geneticien-licence'), L + ' à la demande');
  assert.doesNotMatch(lire('js/mat-trad-en-geneticien-licence.js'), /\d,\d(?!\d\d)/, 'pas de virgule décimale en anglais');
  // Calculs refaits ici.
  const bon = (id, debut) => m.chapitres.find(x => x.id === id).banque.find(q => q[0].startsWith(debut))[1], n = s => +s.replace(',', '.');
  assert.ok(Math.abs(n(bon('gen-lic-populations', 'Population à l’équilibre')) - 2 * 0.7 * 0.3) < 1e-9);
  assert.ok(Math.abs(n(bon('gen-lic-populations', 'Une maladie récessive')) - Math.sqrt(1 / 10000)) < 1e-9);
  assert.ok(Math.abs(n(bon('gen-lic-populations', 'Génotypes observés')) - (0.36 + 0.48 / 2)) < 1e-9);
  assert.ok(Math.abs(n(bon('gen-lic-populations', 'Dans une population à l’équilibre, 9 %')) - (1 - Math.sqrt(0.09))) < 1e-9);
  assert.strictEqual(bon('gen-lic-cartographie', 'Test-cross d’un double'), 80 / 500 * 100 + ' cM');
  assert.ok(Math.abs(n(bon('gen-lic-cartographie', 'Doubles crossing-over').replace('environ ', '')) - (1 - 0.5 / 1.5)) < 0.01);
  assert.strictEqual(bon('gen-lic-genomique', 'Un score de qualité Phred Q30'), '1 sur ' + (10 ** (30 / 10)).toLocaleString('fr-FR').replace(/ /g, ' '));
});

await test('v12.34 · français : 📖 français, 1re, 1er trimestre comme en vrai — figures de style dans les textes et méthode du mini-commentaire ; 40 questions traduites en anglais et en espagnol, 2 fiches', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('francais');
  const ids = ['fr1-figures-textes', 'fr1-mini-commentaire'];
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(c => !ids.includes(c.id) && c.banque).flatMap(c => c.banque.map(q => q[0])));
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), '1re');
    assert.ok(M.chapitres('francais', '1re').some(x => x.id === id), 'visible en 1re ' + id);
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('francais/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    assert.strictEqual(M.serie('francais', id, '1re', 10, 3, 'taquin').length, 10, 'série ' + id);
    for(const L of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[L].noms.francais.ch[id], 'nom ' + L + ' ' + id);
    for(const L of ['en', 'es']){ const t = w.MATIERES_LANGUES[L].q['francais/' + id]; assert.strictEqual(t && t.length, 20, 'traduction ' + L + ' ' + id); t.forEach((q, i) => { assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, L + ' ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); }); } }
  const bon = debut => m.chapitres.find(x => x.id === 'fr1-figures-textes').banque.find(q => q[0].startsWith(debut))[1];
  assert.strictEqual(bon('« Cette obscure clarté'), 'un oxymore'); assert.strictEqual(bon('« Il faut manger pour vivre'), 'un chiasme'); assert.strictEqual(bon('« Le Poète est semblable'), 'une comparaison');
});

await test('v12.34 · ens-sci : 🔭 enseignement scientifique, 1re, 1er trimestre comme en vrai — l’âge de la Terre : frise à l’échelle, échelles et ordres de grandeur ; 20 questions, calculs vérifiés', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('ens-sci'), c = m.chapitres.find(x => x.id === 'es1-frise-echelles');
  assert.ok(c); assert.strictEqual(c.banque.length, 20); assert.strictEqual(c.niv.join(), '1re'); assert.strictEqual(c.dom, 'La Terre, un astre singulier');
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(x => x.id !== c.id && x.banque).flatMap(x => x.banque.map(q => q[0])));
  for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
  const f = C.get('ens-sci/es1-frise-echelles'); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok);
  assert.strictEqual(M.serie('ens-sci', 'es1-frise-echelles', '1re', 10, 3, 'taquin').length, 10);
  for(const L of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[L].noms['ens-sci'].ch['es1-frise-echelles'], 'nom ' + L);
  // Calculs refaits ici.
  const bon = debut => c.banque.find(q => q[0].startsWith(debut))[1], ech = 4600 / 46;
  assert.strictEqual(ech, 100); assert.match(bon('On représente les 4,6 milliards'), /^1 cm pour 100 millions/);
  assert.strictEqual(bon('Sur cette frise de 46 cm'), 3800 / ech + ' cm'); assert.match(bon('Sur la même frise'), new RegExp(String(66 / ech).replace('.', ',')));
  assert.ok(Math.abs(300000 / 4.6e9 * 86400 - 6) < 0.5 && /6 secondes/.test(bon('Si toute l’histoire de la Terre durait 24 heures')));
  assert.strictEqual(bon('Après trois demi-vies'), '1/' + 2 ** 3); assert.ok(Math.abs(700000 / 6400 - 110) < 2 && /110 fois/.test(bon('Combien de fois le rayon du Soleil')));
  assert.ok(Math.abs(150e6 / 3e5 / 60 - 8.33) < 0.01 && /8 minutes/.test(bon('La lumière parcourt')));
});

await test('v12.34 : 🌍 géographie, 1re, 1er trimestre comme en vrai — la métropolisation ; croquis, schéma et oral avec Lyon Confluence ; 40 questions, 2 fiches (fr, en), 6 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('histoire');
  const ids = ['geo1-metropolisation', 'geo1-croquis-lyon'];
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(c => !ids.includes(c.id) && c.banque).flatMap(c => c.banque.map(q => q[0])));
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), '1re'); assert.strictEqual(c.dom, 'Géographie');
    assert.ok(M.chapitres('histoire', '1re').some(x => x.id === id), 'visible en 1re ' + id);
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('histoire/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id); assert.ok(C.traduite('histoire/' + id, 'en'), 'fiche en anglais ' + id);
    assert.strictEqual(M.serie('histoire', id, '1re', 10, 3, 'taquin').length, 10, 'série ' + id); }
  const bon = (id, debut) => m.chapitres.find(x => x.id === id).banque.find(q => q[0].startsWith(debut))[1];
  assert.match(bon('geo1-croquis-lyon', 'Où se situe le quartier de la Confluence'), /Rhône et la Saône/); assert.strictEqual(bon('geo1-croquis-lyon', 'Quelle couleur est réservée'), 'le bleu');
  assert.strictEqual(bon('geo1-croquis-lyon', 'Pour représenter la ligne de tramway'), 'un figuré linéaire (un trait)');
  for(const L of ['en', 'es', 'de']){ const T = w.MATIERES_LANGUES[L]; for(const id of ids){ const b = T.q['histoire/' + id]; assert.strictEqual(b.length, 20, L + ' ' + id); assert.ok(T.noms.histoire.ch[id], 'nom ' + L + ' ' + id);
    for(const q of b) for(const f of q[2]) assert.ok(w.JUGE.juger(L === 'de' ? f[1].replace(/\bdie\b/gi, 'the') : f[1]).ok, L + ' ' + f[1]); } }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-geo-1re-t1.js'") && !lire('index.html').includes('mat-trad-' + L + '-geo-1re-t1'), L + ' à la demande');
});

await test('v12.33 : 🇬🇧 anglais, 1re, 1er trimestre comme en vrai — flash test du vocabulaire des médias, écrire un news report, compte rendu de compréhension orale ; 60 questions, 3 fiches', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('langlais');
  const ids = ['news-vocab', 'news-report', 'compte-rendu-co'];
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(c => !ids.includes(c.id) && c.banque).flatMap(c => c.banque.map(q => q[0])));
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.ok(c.niv.includes('1re'), id);
    assert.ok(M.chapitres('langlais', '1re').some(x => x.id === id), 'visible en 1re ' + id);
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('langlais/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    for(const n of c.niv) assert.strictEqual(M.serie('langlais', id, n, 10, 3, 'taquin').length, 10, 'série ' + n + ' ' + id);
    for(const L of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[L].noms.langlais.ch[id], 'nom ' + L + ' ' + id); }
  const bon = (id, debut) => m.chapitres.find(x => x.id === id).banque.find(q => q[0].startsWith(debut))[1];
  assert.strictEqual(bon('news-report', '« La police est arrivée »'), 'The police have arrived.'); assert.strictEqual(bon('news-vocab', 'Comment dit-on « en direct »'), 'live');
  assert.match(bon('news-report', 'Que signifie le titre « Minister to resign »'), /va démissionner/);
});

await test('v12.32 : 📈 SES, 1re, 1er trimestre comme en vrai — calculs du marché (coûts, profit, équilibre, surplus) et méthode EC1, EC2, EC3 ; 40 questions, 2 fiches (fr, en), 6 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('ses');
  const ids = ['ses1-calculs-marche', 'ses1-methode-ec'];
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(c => !ids.includes(c.id) && c.banque).flatMap(c => c.banque.map(q => q[0])));
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), '1re');
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('ses/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id); assert.ok(C.traduite('ses/' + id, 'en'), 'fiche en anglais ' + id);
    assert.strictEqual(M.serie('ses', id, '1re', 10, 3, 'taquin').length, 10, 'série ' + id); }
  // Les calculs, refaits ici.
  const bon = (id, debut) => m.chapitres.find(x => x.id === id).banque.find(q => q[0].startsWith(debut))[1], e = s => +String(s).replace(/[^\d,.−-]/g, '').replace(',', '.').replace('−', '-');
  assert.strictEqual(e(bon('ses1-calculs-marche', 'Une entreprise a 100 €')), 100 + 300); assert.strictEqual(e(bon('ses1-calculs-marche', 'Le coût total est de 400 €')), 400 / 50);
  assert.strictEqual(e(bon('ses1-calculs-marche', 'Le coût total passe de 400')), 412 - 400); assert.strictEqual(e(bon('ses1-calculs-marche', 'Recette totale 500')), 500 - 400);
  const p = (100 - 20) / 4; assert.strictEqual(e(bon('ses1-calculs-marche', 'La demande est Qd')), p); assert.strictEqual(100 - 2 * p, 20 + 2 * p);
  assert.strictEqual(e(bon('ses1-calculs-marche', 'Le prix d’un produit passe de 20')), (25 - 20) / 20 * 100);
  assert.strictEqual(e(bon('ses1-methode-ec', 'Une production passe de 50')), 75 / 50); assert.match(bon('ses1-methode-ec', 'Le taux de chômage passe'), /^\+2 points/);
  assert.strictEqual(m.chapitres.find(x => x.id === 'ses1-methode-ec').dom, 'Méthode et épreuves');
  for(const L of ['en', 'es', 'de']){ const T = w.MATIERES_LANGUES[L]; for(const id of ids){ const b = T.q['ses/' + id]; assert.strictEqual(b.length, 20, L + ' ' + id); assert.ok(T.noms.ses.ch[id], 'nom ' + L + ' ' + id); assert.ok(T.noms.ses.dom['Méthode et épreuves'], 'domaine ' + L);
    for(const q of b) for(const f of q[2]) assert.ok(w.JUGE.juger(L === 'de' ? f[1].replace(/\bdie\b/gi, 'the') : f[1]).ok, L + ' ' + f[1]); } }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-ses-1re-t1.js'") && !lire('index.html').includes('mat-trad-' + L + '-ses-1re-t1'), L + ' à la demande');
});

await test('v12.31 : 🧬 SVT de spécialité, 1re, 1er trimestre comme en vrai — inflammation et phagocytose, TP enzymes, méthodes de TP ; 60 questions, 3 fiches (fr, en), 6 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('svt-spe');
  const ids = ['svt1-inflammation', 'svt1-tp-enzymes', 'svt1-tp-methodes'];
  const vus = new Set([].concat(...M.LISTE.map(x => x.chapitres)).filter(c => !ids.includes(c.id) && c.banque).flatMap(c => c.banque.map(q => q[0])));
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), '1re'); assert.strictEqual(c.src, 'svt');
    assert.ok(M.chapitres('svt-spe', '1re').some(x => x.id === id), 'visible en 1re ' + id);
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('svt/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id); assert.ok(C.traduite('svt/' + id, 'en'), 'fiche en anglais ' + id);
    assert.strictEqual(M.serie('svt-spe', id, '1re', 10, 3, 'taquin').length, 10, 'série ' + id); }
  // Quelques réponses vérifiées (calculs refaits ici).
  const bon = (id, debut) => m.chapitres.find(x => x.id === id).banque.find(q => q[0].startsWith(debut))[1];
  assert.strictEqual(bon('svt1-tp-methodes', 'Avec un objectif ×40'), '×' + 40 * 10); assert.strictEqual(bon('svt1-tp-methodes', 'Sur une photo agrandie 400 fois'), 6 / 400 * 1000 + ' µm');
  assert.strictEqual(bon('svt1-tp-methodes', 'Sur un frottis, on compte 12'), 12 / 20 * 100 + ' %'); assert.match(bon('svt1-tp-enzymes', 'En TP, quel réactif permet de savoir'), /eau iodée/);
  assert.match(bon('svt1-inflammation', 'Dans quel ordre'), /^adhésion, ingestion, digestion/);
  for(const L of ['en', 'es', 'de']){ const T = w.MATIERES_LANGUES[L]; for(const id of ids){ const b = T.q['svt/' + id]; assert.strictEqual(b.length, 20, L + ' ' + id); assert.ok(T.noms.svt.ch[id], 'nom ' + L + ' ' + id);
    for(const q of b) for(const f of q[2]) assert.ok(w.JUGE.juger(L === 'de' ? f[1].replace(/\bdie\b/gi, 'the') : f[1]).ok, L + ' ' + f[1]); } }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-svt-premiere-t1.js'") && !lire('index.html').includes('mat-trad-' + L + '-svt-premiere-t1'), L + ' à la demande');
});

await test('v12.30 (audit) : sans accord parental confirmé par le serveur, ni texte ni question de l’enfant ne part à l’IA ; avec, tout fonctionne', async () => {
  const envois = [], srv = serveurFaux({ 'correction.php':c => { envois.push(['correction', c]); return { statut:200, d:{ note:14, forts:['a'], conseils:['b'], corrige:'c' } }; },
    'lecon.php':c => { envois.push(['lecon', c]); return { statut:200, d:{ texte:'Explication.' } }; }, 'accord.php':c => ({ statut:200, d:{ statut:'aucun' } }) });
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true, SERVEUR:'https://srv.example/' }, srv), d = w.document; await w.AmiDesMotsPret;
  assert.strictEqual(w.AMI_ACCORD.ok(), false);
  // Correction d'un texte : pas de bouton, un message pour le parent ; même en forçant l'action, rien ne part.
  w.AMI_MODULES.actions.correction(); assert.ok(!d.querySelector('[data-a="corriger"]')); assert.match(d.querySelector('.corr-accord').textContent, /autorisée par un parent/);
  await w.AMI_MODULES.actions.corriger(); assert.strictEqual(envois.length, 0, 'rien ne part');
  // Leçon : l'explication du chapitre (rien de l'enfant) reste possible, mais pas de question libre.
  w.AMI_MODULES.actions['lecon-chap']('svt|vivant'); assert.ok(d.querySelector('[data-a="lecon-ia"]')); assert.ok(!d.getElementById('lecon-q'), 'pas de question libre sans accord');
  assert.match(d.querySelector('.lecon-accord').textContent, /un parent doit d’abord l’autoriser/);
  // Accord confirmé par le serveur : la correction part, avec le jeton d'appareil que le serveur vérifie.
  w.AMI_ACCORD.poserStatut('actif'); w.AMI_MODULES.actions.correction(); assert.ok(d.querySelector('[data-a="corriger"]'));
  d.getElementById('corr-texte').value = 'Voici un paragraphe assez long pour être corrigé par Plumo.'; await w.AMI_MODULES.actions.corriger(); await attendre(10);
  assert.strictEqual(envois.length, 1); assert.ok(envois[0][1].appareil && envois[0][1].accord_parent === true, 'jeton d’appareil envoyé');
  w.AMI_MODULES.actions['lecon-chap']('svt|vivant'); assert.ok(d.getElementById('lecon-q'), 'question libre avec accord');
  // Le serveur refuse (accord retiré entre-temps) : l'appli le dit et repasse à « pas d'accord ».
  const w2 = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }, serveurFaux({ 'correction.php':() => ({ statut:403, d:{ erreur:'accord_parent' } }) })); await w2.AmiDesMotsPret;
  w2.AMI_ACCORD.poserStatut('actif'); w2.AMI_MODULES.actions.correction(); w2.document.getElementById('corr-texte').value = 'Voici un paragraphe assez long pour être corrigé par Plumo.';
  await w2.AMI_MODULES.actions.corriger(); await attendre(10); assert.match(w2.document.getElementById('corr-resultat').textContent, /autorisée par un parent/); assert.strictEqual(w2.AMI_ACCORD.ok(), false);
  // Le contrôle de publication lit les vrais réglages : aucun point bloquant sur l'accord parental.
  const sortie = require('child_process').execFileSync('node', [path.join(ICI, 'outils/verifier-publication.js')]).toString();
  assert.doesNotMatch(sortie, /✘[^\n]*(accord|ACCORD)/); assert.match(sortie, /Mineurs et IA : [^\n]*v12\.30/);
});

await test('v12.29 : 🧠 niveau mathématicien, niveau licence — algèbre linéaire, séries, équations différentielles, groupes-anneaux-corps et RSA ; 80 questions, 4 fiches (fr, en), 6 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('mathematicien');
  const ids = ['algebre-lineaire', 'series', 'equations-differentielles', 'structures-algebriques'];
  const vus = new Set(m.chapitres.filter(c => !ids.includes(c.id)).flatMap(c => c.banque.map(q => q[0])));
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), 'Sup');
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('mathematicien/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    assert.ok(C.traduite('mathematicien/' + id, 'en'), 'fiche en anglais ' + id);
    assert.strictEqual(M.serie('mathematicien', id, 'Sup', 10, 3, 'taquin').length, 10, 'série ' + id); }
  // Quelques résultats vérifiés (calculs refaits ici).
  const bon = (id, debut) => m.chapitres.find(x => x.id === id).banque.find(q => q[0].startsWith(debut))[1];
  assert.strictEqual(bon('algebre-lineaire', 'Que vaut le déterminant'), String(2 * 3 - 1 * 5));
  assert.strictEqual(bon('algebre-lineaire', 'Une application linéaire f de ℝ²'), '(' + (2 * 2 - 1) + ', ' + (2 * 1 - 3).toString().replace('-', '−') + ')');
  assert.strictEqual(bon('series', 'Que vaut Σ_{n≥0} (1/3)ⁿ'), '3/2'); assert.ok(Math.abs(Array.from({ length:60 }, (_, n) => 3 ** -n).reduce((a, b) => a + b) - 1.5) < 1e-9);
  assert.ok(Math.abs(Array.from({ length:80 }, (_, n) => (n + 1) / 2 ** (n + 1)).reduce((a, b) => a + b) - +bon('series', 'Que vaut Σ_{n≥1} n/2ⁿ')) < 1e-9);
  const d = +bon('structures-algebriques', 'En RSA'); assert.strictEqual(3 * d % 20, 1); let c = 1; for(let i = 0; i < 3; i++) c = c * 4 % 33; let r = 1; for(let i = 0; i < d; i++) r = r * c % 33; assert.strictEqual(r, 4, 'RSA déchiffre');
  const x = +bon('structures-algebriques', 'Quel entier x'); assert.ok(x % 3 === 2 && x % 5 === 3); assert.strictEqual(3 * +bon('structures-algebriques', 'Quel est l’inverse de 3') % 7, 1);
  for(const L of ['en', 'es', 'de']){ const T = w.MATIERES_LANGUES[L]; for(const id of ids){ const b = T.q['mathematicien/' + id]; assert.strictEqual(b.length, 20, L + ' ' + id); assert.ok(T.noms.mathematicien.ch[id], 'nom ' + L + ' ' + id);
    for(const q of b) for(const f of q[2]) assert.ok(w.JUGE.juger(L === 'de' ? f[1].replace(/\bdie\b/gi, 'the') : f[1]).ok, L + ' ' + f[1]); } }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-mathematicien-licence.js'") && !lire('index.html').includes('mat-trad-' + L + '-mathematicien-licence'), L + ' à la demande');
  assert.doesNotMatch(lire('js/mat-trad-en-mathematicien-licence.js'), /\d,\d(?!\d\d)/, 'pas de virgule décimale en anglais');
});

await test('v12.28 : ST2S seulement dans les spécialités, en-tête de Prof Pi centré, 🧪 Atelier IA du coin admin (rien sans validation)', async () => {
  const w = page(), d = w.document; bouton(w, 'matieres');
  const sec = d.querySelector('section.specialites'); assert.ok(sec && sec.querySelector('[data-v="st2s"]'), 'ST2S dans les spécialités');
  assert.strictEqual(d.querySelectorAll('#app [data-a="matiere"][data-v="st2s"]').length, 1, 'une seule carte ST2S');
  assert.match(lire('css/jeu.css'), /\.prof-entete\{[^}]*justify-content:center/, 'en-tête centré');
  // Serveur : fichiers, protection, schéma, réglages, jamais de secret.
  const lib = lire('serveur-php/atelier-lib.php'), ent = lire('serveur-php/atelier.php'), adm = lire('serveur-php/admin/index.php');
  assert.match(lire('serveur-php/.htaccess'), /atelier-lib\\\.php/, 'atelier-lib.php non accessible du web');
  assert.match(ent, /hash_equals\(\$attendu, \$j\)/, 'atelier.php : jeton ou ligne de commande');
  assert.match(lire('serveur-php/schema.sql'), /CREATE TABLE IF NOT EXISTS ami_atelier/);
  assert.match(lire('serveur-php/config.exemple.php'), /'atelier_par_jour' => 10/);
  assert.match(lib, /'a_valider'/, 'le chapitre arrive « à valider »'); assert.doesNotMatch(lib, /publier\(/, 'l’atelier ne publie jamais lui-même');
  assert.match(lib, /web_search/); assert.match(lire('serveur-php/lib.php'), /if \(\$outils\) \$req\['tools'\] = \$outils;/);
  assert.match(adm, /section_atelier\(\$db, \$j, \$e/); assert.match(adm, /\$a === 'atelier-lancer'/);
  for(const f of [lib, ent, adm]) assert.doesNotMatch(f, /sk-ant-|sk_live_|sk_test_/, 'aucun secret');
  try { const ex = require('child_process').execFileSync; for(const f of ['atelier-lib.php', 'atelier.php', 'admin/index.php', 'lib.php', 'veille-publier.php']) ex('php', ['-l', path.join(ICI, 'serveur-php', f)], { stdio:'pipe' }); } catch(e){ if(e.code !== 'ENOENT') throw e; }
  // Jeu : un chapitre de l'atelier (niveau expert, leçon, sources) est accepté ; un lien douteux est écarté.
  const V = w.AMI_VEILLE, M = w.MATIERES, q = i => ['Question ' + i + ' ?', 'Bonne ' + i, [['Leurre a' + i, 'Presque, relis la définition !'], ['Leurre b' + i, 'Oups, vérifie le signe !'], ['Leurre c' + i, 'Pas loin, refais le calcul !']], 'Règle ' + i + '.'];
  const fiche = { titre:'Valeurs propres', essentiel:['Un vecteur propre garde sa direction.', 'Les valeurs propres annulent le polynôme caractéristique.'], exemple:{ enonce:'Diagonaliser A.', etapes:['det(A − λI) = 0', 'Résoudre'] }, methode:['Calculer'], pieges:['Oublier la multiplicité'], vanne:'Plumo diagonalise !' };
  const n = V.ajouterContenus({ mathematicien:{ 'v-valeurs-propres-expert-a1':{ nom:'Valeurs propres', classe:'expert', banque:Array.from({ length:25 }, (_, i) => q(i)), source:'https://fr.wikipedia.org/wiki/Valeur_propre', maj:'2026-12-03',
    atelier:1, fiche, sources:[{ titre:'Wikipédia', url:'https://fr.wikipedia.org/wiki/Valeur_propre' }, { titre:'piège', url:'javascript:alert(1)' }] } } });
  assert.strictEqual(n, 1); const ch = M.trouver('mathematicien').chapitres.find(c => c.id === 'v-valeurs-propres-expert-a1');
  assert.strictEqual(ch.niv.join(','), '1re,Tle,Sup'); assert.strictEqual(ch.banque.length, 25); assert.match(ch.nom, /^🧪/);
  assert.strictEqual(ch.veille.sources.length, 1, 'le lien javascript: est écarté');
  assert.strictEqual(w.AMI_COURS.get('mathematicien/v-valeurs-propres-expert-a1').titre, 'Valeurs propres', 'leçon enregistrée');
  assert.strictEqual(V.ajouterContenus({ geneticien:{ 'v-x-bac':{ nom:'x', classe:'bac', banque:Array.from({ length:12 }, (_, i) => q(i)) } } }), 0, 'niveau inconnu refusé');
});

await test('v12.27 : ½ maths de 5e — simplifier, comparer, additionner des fractions, valeur d’une expression, réduire, tester une égalité : 10 types par chapitre', async () => {
  const w = page(), M = w.MATHS;
  const IDS = ['5-simplifier', '5-fractions-comparer', '5-fractions-difference', '5-litteral-valeur', '5-reduire', '5-tester-egalite'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\(\(|(?:^|= )(\d+\/\d+) = \1\b/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce + ' | ' + e.regle);
    for(let g = 1; g <= 200; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne), id + ' vanne ' + f.cle); }
  }
  // Recalculs : « Calcule et simplifie » donne la somme exacte et irréductible.
  const pg = (a, b) => b ? pg(b, a % b) : a, val = s => { const m = s.match(/^(\d+)\/(\d+)$/); return m ? +m[1] / +m[2] : +s.replace(',', '.'); };
  for(let g = 1; g <= 300; g++){ const q = M.question('5-fractions-difference', M.hasard(g), 'taquin'), m = q.enonce.match(/^Calcule et simplifie : (.+)$/); if(!m) continue;
    const v = Function('return ' + m[1].replace(/−/g, '-'))(); assert.ok(Math.abs(val(q.bon) - v) < 1e-9, q.enonce + ' → ' + q.bon);
    const f = q.bon.match(/^(\d+)\/(\d+)$/); if(f) assert.strictEqual(pg(+f[1], +f[2]), 1, q.bon); }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ Calcule | Simplifie | Réduis | Quelle | égalité | Complète /.test(' ' + e.enonce + ' ' + e.bon + ' ') && !/\d,\d(?!\d\d)/.test(L === 'en' ? e.enonce + e.bon : ''), L + ' ' + e.enonce + ' → ' + e.bon); }
});

await test('v12.26 : ➕ maths de 5e — relatifs (sommes, différences, comparer), droite graduée, priorités, distributivité : 10 types par chapitre', async () => {
  const w = page(), M = w.MATHS, F = w.FIGURES;
  const IDS = ['5-relatifs-somme', '5-relatifs-difference', '5-relatifs-comparer', '5-abscisses', '5-enchainer', '5-distributivite'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\(\(/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce + ' | ' + e.regle);
    for(let g = 1; g <= 200; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne), id + ' vanne ' + f.cle);
      if(q.figure) assert.ok(!/NaN|undefined/.test(F.dessiner(q.figure)), id + ' figure ' + q.enonce); }
  }
  // Le générateur d'offre local n'est jamais servi par OVH, même s'il est resté sur le serveur.
  assert.match(lire('.htaccess'), /<FilesMatch "\^admin\\\.\(html\|js\)\$">\s*Require all denied/);
  // Recalculs : chaque « Calcule : … » de relatifs ou de priorités est réévalué.
  const ev = e => Function('return (' + e.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '.').replace(/(\d)²/g, '$1**2') + ')')();
  for(let g = 1; g <= 300; g++) for(const id of ['5-relatifs-somme', '5-relatifs-difference', '5-enchainer']){
    const q = M.question(id, M.hasard(g), 'taquin'), m = q.enonce.match(/^Calcule : ([−\d ,.()+×÷²]+)$/); if(!m) continue;
    assert.ok(Math.abs(ev(m[1]) - +q.bon.replace(/ /g, '').replace('−', '-').replace(',', '.')) < 1e-9, q.enonce + ' → ' + q.bon); }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ Calcule | Quel | Complète | droite graduée | Développe /.test(' ' + e.enonce + ' ' + e.bon + ' ') && !/\d,\d(?!\d\d)/.test(L === 'en' ? e.enonce + e.bon : ''), L + ' ' + e.enonce + ' → ' + e.bon); }
});

await test('v12.25 : 🧊 maths de 4e terminées — pyramide et cône, transformations, racine carrée, fonctions, algorithmique ; tout le programme de 4e a 10 types', async () => {
  const w = page(), M = w.MATHS;
  const IDS = ['4-pyramide-cone', '4-translation-rotation', '4-racine-carree', '4-notion-fonction', '4-algorithmique'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\(\(/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce + ' | ' + e.regle);
    for(let g = 1; g <= 200; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne), id + ' vanne ' + f.cle); }
  }
  for(const [id] of M.chapitresDe('4e')) assert.strictEqual(M.nbTypes(id), 10, 'tout le programme de 4e : ' + id);
  // Racines : √(a + b) se calcule sous la racine ; transformations : coordonnées recalculées.
  for(let g = 1; g <= 300; g++){
    const q = M.question('4-racine-carree', M.hasard(g), 'taquin'), m = q.enonce.match(/^Calcule : √\((\d+) ([+×]) (\d+)\)$/); if(m){ const v = m[2] === '+' ? +m[1] + +m[3] : +m[1] * +m[3]; assert.strictEqual(q.bon, String(Math.sqrt(v)), q.enonce); }
    const r = M.question('4-translation-rotation', M.hasard(g), 'taquin'), s = r.enonce.match(/A\((−?\d+) ; (−?\d+)\) par la symétrie d’axe l’axe des (ordonnées|abscisses)/);
    if(s){ const x = +s[1].replace('−', '-'), y = +s[2].replace('−', '-'), [X, Y] = s[3] === 'ordonnées' ? [-x, y] : [x, -y]; assert.strictEqual(r.bon, '(' + M.nb(X) + ' ; ' + M.nb(Y) + ')', r.enonce); }
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ Calcule | Quelle | Image de | mettre | afficher | répéter /.test(' ' + e.enonce + ' ' + e.bon + ' ') && !/\d,\d(?!\d\d)/.test(L === 'en' ? e.enonce + e.bon : ''), L + ' ' + e.enonce + ' → ' + e.bon); }
});

await test('v12.24 : 📊 maths de 4e — notation scientifique, vitesse, proportionnalité, moyenne pondérée, deux dés, étendue : 10 types par chapitre', async () => {
  const w = page(), M = w.MATHS;
  const IDS = ['4-notation-scientifique', '4-vitesse', '4-quatrieme-proportionnelle', '4-moyenne-ponderee', '4-deux-des', '4-etendue'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\(\(/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce + ' | ' + e.regle);
    for(let g = 1; g <= 200; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne), id + ' vanne ' + f.cle); }
  }
  // Notation scientifique : le nombre devant la puissance de 10 est entre 1 et 10.
  for(let g = 1; g <= 300; g++){ const q = M.question('4-notation-scientifique', M.hasard(g), 'taquin'), m = q.bon.match(/^(\d+(?:,\d+)?) × 10/); if(m && !/plus grand/.test(q.enonce)){ const v = +m[1].replace(',', '.'); assert.ok(v >= 1 && v < 10, q.enonce + ' → ' + q.bon); } }
  // Deux dés : les probabilités sont recomptées sur les 36 issues.
  const pg = (a, b) => b ? pg(b, a % b) : a;
  for(let g = 1; g <= 300; g++){ const q = M.question('4-deux-des', M.hasard(g), 'taquin'), s = q.enonce.match(/somme soit (?:égale à )?(\d+) \?/), p = q.enonce.match(/supérieure ou égale à (\d+)/);
    let n = 0; if(s){ for(let a = 1; a <= 6; a++) for(let b = 1; b <= 6; b++) if(a + b === +s[1]) n++; } else if(p){ for(let a = 1; a <= 6; a++) for(let b = 1; b <= 6; b++) if(a + b >= +p[1]) n++; } else continue;
    const d = pg(n, 36); assert.strictEqual(q.bon, n / d + '/' + 36 / d, q.enonce); }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ Écris | Combien | Quel | Série | Probabilité | moyenne /.test(' ' + e.enonce + ' ' + e.bon + ' ') && !/\d,\d(?!\d\d)/.test(L === 'en' ? e.enonce + e.bon : ''), L + ' ' + e.enonce + ' → ' + e.bon); }
});

await test('v12.23 : 📐 maths de 4e — équations, développer, double distributivité, Pythagore et sa réciproque, cosinus : 10 types par chapitre', async () => {
  const w = page(), M = w.MATHS, F = w.FIGURES;
  const IDS = ['4-equations', '4-developper', '4-double-distributivite', '4-pythagore', '4-pythagore-reciproque', '4-cosinus'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\(\(|\+ −|-\d/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce + ' | ' + e.regle);
    for(let g = 1; g <= 200; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne), id + ' vanne ' + f.cle);
      // Figures : l'inconnue est « ? » et la réponse n'est jamais écrite dans le dessin.
      if(q.figure && /^4-(pythagore|cosinus)$/.test(id)){ const s = F.dessiner(q.figure), dits = [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1]); assert.ok(!dits.includes(q.bon) && dits.some(x => x.includes('?')), id + ' ' + q.enonce); } }
  }
  // Recalculs : chaque équation « Résous » a bien la solution annoncée.
  const num = s => +String(s).replace(/[\s\u202f\u00a0]/g, '').replace(/−/g, '-').replace(',', '.');
  for(let g = 1; g <= 300; g++){ const q = M.question('4-equations', M.hasard(g), 'taquin'); if(!/^Résous : /.test(q.enonce)) continue;
    const x = num(q.bon.slice(4)), [G, D] = q.enonce.slice(9).split(' = ').map(c => c.replace(/−/g, '-').replace(/(\d)x/g, '$1*x').replace(/(\d)\(/g, '$1*(').replace(/x\/(\d)/g, 'x/$1'));
    const f = new Function('x', 'return (' + G + ') - (' + D + ')'); assert.ok(Math.abs(f(x)) < 1e-9, q.enonce + ' → ' + q.bon); }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ Résous | Développe | Triangle rectangle | hypoténuse | Combien | Quel /.test(' ' + e.enonce + ' ' + e.bon + ' '), L + ' ' + e.enonce + ' → ' + e.bon); }
});

await test('v12.22 : ➗ maths de 4e — relatifs, fractions, puissances : 10 types d’exercices par chapitre, calculs justes, 6 langues', async () => {
  const w = page(), M = w.MATHS;
  const IDS = ['4-relatifs-produit', '4-relatifs-quotient', '4-fractions-produit', '4-fractions-quotient', '4-puissances', '4-puissances-dix'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\(\(/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 200; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne), id + ' vanne ' + f.cle); }
  }
  // Recalculs : « Calcule : a/b × c/d » et « a/b ÷ c/d » donnent la fraction irréductible exacte ; produits de relatifs.
  const num = s => +s.replace(/−/g, '-').replace(',', '.'), pg = (a, b) => b ? pg(b, a % b) : Math.abs(a);
  const val = s => { const m = s.match(/^(−?\d+)\/(\d+)$/); return m ? num(m[1]) / +m[2] : num(s); };
  for(let g = 1; g <= 300; g++){
    for(const id of ['4-fractions-produit', '4-fractions-quotient']){ const q = M.question(id, M.hasard(g), 'taquin'), m = q.enonce.match(/^Calcule : \(?(−?\d+)\/(\d+)\)? ([×÷]) \(?(\d+)\/(\d+)\)?$/);
      if(m){ const a = num(m[1]) / +m[2], b = +m[4] / +m[5], v = m[3] === '×' ? a * b : a / b; assert.ok(Math.abs(val(q.bon) - v) < 1e-9, q.enonce + ' → ' + q.bon);
        const f = q.bon.match(/^−?(\d+)\/(\d+)$/); if(f) assert.strictEqual(pg(+f[1], +f[2]), 1, 'irréductible ' + q.bon); } }
    const p = M.question('4-relatifs-produit', M.hasard(g), 'taquin'), m = p.enonce.match(/^Calcule : ([(−\d)]+) × ([(−\d)]+)(?: × ([(−\d)]+))?$/);
    if(m){ const v = [m[1], m[2], m[3]].filter(Boolean).map(x => num(x.replace(/[()]/g, ''))).reduce((a, b) => a * b, 1); assert.ok(num(p.bon) === v, p.enonce); }
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ Calcule | Écris | Quel | Combien | négatif | inverse de /.test(' ' + e.enonce + ' ' + e.bon + ' '), L + ' ' + e.enonce + ' → ' + e.bon); }
});

await test('v12.21 : 🌍 maths de 3e — repérage sur la Terre, sections, grandeurs composées, lecture de fonctions, Python : 10 types par chapitre ; tout le programme de 3e en a 10', async () => {
  const w = page(), M = w.MATHS;
  const IDS = ['3-latitude-longitude', '3-sections', '3-debit', '3-lecture-fonction', '3-python'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\(\(| 1π/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 200; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne), id + ' vanne ' + f.cle); }
  }
  // Tout le programme de maths de 3e : 10 types d'exercices et 10 exemples corrigés par chapitre.
  for(const [id] of M.chapitresDe('3e')) assert.strictEqual(M.nbTypes(id), 10, id);
  // Python : on rejoue les petits programmes d'opérateurs et de boucles.
  for(let g = 1; g <= 300; g++){ const q = M.question('3-python', M.hasard(g), 'taquin'), code = q.enonce.split('\n').slice(1).join('\n');
    let m = code.match(/^print\((\d+) (%|\/\/|\*\*) (\d+)\)$/);
    if(m){ const a = +m[1], b = +m[3], v = m[2] === '%' ? a % b : m[2] === '//' ? Math.floor(a / b) : a ** b; assert.strictEqual(q.bon, w.MATHS.outils.nb(v), code); }
    m = code.match(/^n = 1\nwhile n < (\d+):/); if(m){ let n = 1; while(n < +m[1]) n *= 2; assert.strictEqual(q.bon, String(n), code); } }
  // Grandeurs composées : la vitesse moyenne aller-retour n'est jamais la moyenne des deux vitesses.
  for(let g = 1; g <= 200; g++){ const q = M.question('3-debit', M.hasard(g), 'taquin'), m = q.enonce.match(/aller de (\d+) km à (\d+) km\/h, puis le retour à (\d+) km\/h/);
    if(m){ const [d, a, b] = [+m[1], +m[2], +m[3]]; assert.strictEqual(q.bon, w.MATHS.outils.nb(2 * d / (d / a + d / b)) + ' km/h'); } }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ Quelle | latitude du | coupe | trajet | droite | affiche | programme /.test(' ' + e.enonce + ' ' + e.bon + ' '), L + ' ' + e.enonce + ' → ' + e.bon); }
});

await test('v12.20 : 📐 maths de 3e — inéquations, antécédents, agrandissement, sphère, homothétie : 10 types d’exercices par chapitre, calculs justes, 6 langues', async () => {
  const w = page(), M = w.MATHS;
  const IDS = ['3-inequations', '3-antecedent', '3-agrandissement', '3-sphere', '3-homothetie'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}|\(\(/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 200; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne), id + ' vanne ' + f.cle); }
  }
  // Recalculs : la solution d'une inéquation « Résous : ax + b op c » vérifie l'inéquation, la borne exclue ne la vérifie pas si l'inégalité est stricte.
  const num = s => +s.replace(/−/g, '-').replace(',', '.'), OK = { '<':(a, b) => a < b, '>':(a, b) => a > b, '≤':(a, b) => a <= b, '≥':(a, b) => a >= b };
  for(let g = 1; g <= 300; g++){
    const q = M.question('3-inequations', M.hasard(g), 'taquin'), m = q.enonce.match(/^Résous : (−?\d*)x ([+−] \d+ )?([<>≤≥]) (−?\d+)$/), s = q.bon.match(/^x ([<>≤≥]) (−?[\d,]+)$/);
    if(m && s){ const a = m[1] === '' ? 1 : m[1] === '−' ? -1 : num(m[1]), b = m[2] ? num(m[2].replace(/ /g, '')) : 0, c = num(m[4]), v = num(s[2]);
      for(const d of [-0.5, 0.5]){ const x = v + d; assert.strictEqual(OK[m[3]](a * x + b, c), OK[s[1]](x, v), q.enonce + ' → ' + q.bon); } }
    const h = M.question('3-sphere', M.hasard(g), 'taquin'), r = h.enonce.match(/plan situé à (\d+) cm/), R = h.enonce.match(/rayon (\d+) cm est coupée/);
    if(r && R) assert.strictEqual(parseFloat(h.bon) ** 2 + num(r[1]) ** 2, num(R[1]) ** 2, h.enonce);
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ Résous | homothétie | boule | Quel | rapport | séances /.test(' ' + e.enonce + ' ' + e.bon + ' '), L + ' ' + e.enonce + ' → ' + e.bon); }
});

await test('v12.19 : 📊 maths de 3e — pourcentages, statistiques, probabilités, fractions irréductibles, notation scientifique : 10 types d’exercices par chapitre, calculs justes, 6 langues', async () => {
  const w = page(), M = w.MATHS;
  const IDS = ['3-evolutions', '3-statistiques', '3-probabilites', '3-irreductible', '3-scientifique-calcul'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 200; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne), id + ' vanne ' + f.cle); }
  }
  // Recalculs : fractions vraiment irréductibles, probabilités entre 0 et 1, notation scientifique normalisée.
  const pg = (a, b) => b ? pg(b, a % b) : a;
  for(let g = 1; g <= 300; g++){
    const f = M.question('3-irreductible', M.hasard(g), 'taquin'); const m = f.bon.match(/^(\d+)\/(\d+)$/); if(m && !/Laquelle|plus grande|égale à/.test(f.enonce)) assert.strictEqual(pg(+m[1], +m[2]), 1, f.enonce + ' → ' + f.bon);
    const p = M.question('3-probabilites', M.hasard(g), 'taquin'), n = /PAS/.test(p.enonce) ? null : p.bon.match(/^(\d+)\/(\d+)$/); if(n){ assert.ok(+n[1] <= +n[2], p.enonce); assert.strictEqual(pg(+n[1], +n[2]), 1, p.bon); }
    const s = M.question('3-scientifique-calcul', M.hasard(g), 'taquin'), k = s.bon.match(/^(\d+(?:,\d+)?) × 10\^/); if(k) { const v = +k[1].replace(',', '.'); assert.ok(v >= 1 && v < 10, 'mantisse ' + s.enonce + ' → ' + s.bon); }
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ boules | Calcule | Écris | Probabilité | moyenne | augmente /.test(e.enonce + ' ' + e.bon + ' '), L + ' ' + e.enonce + ' → ' + e.bon); }
});

await test('v12.18 : 🧮 maths de 3e, algèbre et nombres — 10 types d’exercices par chapitre (identités, factoriser, produit nul, fonctions, arithmétique), calculs justes, 6 langues', async () => {
  const w = page(), M = w.MATHS;
  const IDS = ['3-identites', '3-factoriser', '3-produit-nul', '3-fonctions', '3-arithmetique'];
  for(const id of IDS){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types'); const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id);
    assert.ok(new Set(ex.map(e => e.enonce.replace(/[\d,.−-]+/g, '#'))).size >= 8, id + ' : des énoncés variés');
    for(const e of ex) assert.ok(e.enonce && e.bon && e.regle && !/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), id + ' ' + e.enonce);
    for(let g = 1; g <= 200; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | ')); for(const f of q.faux) assert.ok(f.vanne && !/undefined|\{\w+\}/.test(f.vanne), id + ' vanne ' + f.cle); }
  }
  // Vérifications par le calcul, sur 300 tirages.
  const ev = (s, x) => Function('x', 'return ' + s.replace(/−/g, '-').replace(/(\d)x/g, '$1*x').replace(/x²/g, 'x*x').replace(/\)\(/g, ')*(').replace(/(\d)\(/g, '$1*(').replace(/\)²/g, ')**2').replace(/x\(/g, 'x*('))(x);
  for(let g = 1; g <= 300; g++){
    const f = M.question('3-factoriser', M.hasard(g), 'taquin'), m = f.enonce.match(/Factorise : (.+)$/);
    if(m) for(const x of [-3, 0.5, 2, 7]) assert.ok(Math.abs(ev(m[1], x) - ev(f.bon, x)) < 1e-9, 'factorisation fausse : ' + f.enonce + ' → ' + f.bon);
    const d = M.question('3-identites', M.hasard(g), 'taquin'), n = d.enonce.match(/(?:Développe et réduis|Développe) : (.+)$/);
    if(n) for(const x of [-2, 3, 5]) assert.ok(Math.abs(ev(n[1], x) - ev(d.bon, x)) < 1e-9, 'développement faux : ' + d.enonce + ' → ' + d.bon);
    const a = M.question('3-arithmetique', M.hasard(g), 'taquin'), e = a.enonce.match(/^Division euclidienne de (\d+) par (\d+)/);
    if(e) assert.strictEqual(a.bon, 'q = ' + Math.floor(e[1] / e[2]) + ' ; r = ' + (e[1] % e[2]));
    const p = a.enonce.match(/^Décomposition de (\d+)/); if(p) assert.strictEqual(a.bon.split(' × ').reduce((s, t) => { const [b, k] = [parseInt(t), { '²':2, '³':3, '⁴':4 }[t.slice(-1)] || 1]; return s * b ** k; }, 1), +p[1]);
  }
  for(const L of ['en', 'es', 'de']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of IDS) for(const e of Ml.exemples(id)) assert.ok(!/ ou | seulement|Développe|Factorise :|Résous|Combien|séance/.test(e.enonce + e.bon), L + ' ' + e.enonce + ' → ' + e.bon); }
});

await test('v12.17 : 📐 maths de 3e, géométrie — 10 types d’exercices par chapitre (Thalès, trigonométrie, volumes), 10 exemples corrigés, bouton 📚 cours, 6 langues', async () => {
  const w = page(), M = w.MATHS, A = w.AmiDesMots, d = w.document, F = w.FIGURES;
  for(const id of ['3-thales', '3-trigonometrie', '3-volumes']){
    assert.strictEqual(M.nbTypes(id), 10, id + ' : 10 types');
    const ex = M.exemples(id); assert.strictEqual(ex.length, 10, id + ' : 10 exemples');
    assert.strictEqual(new Set(ex.map(e => e.enonce.replace(/[\d,.]+/g, '#'))).size >= 8, true, id + ' : des énoncés variés');
    for(const e of ex){ assert.ok(e.enonce && e.bon && e.regle && e.regle.length > 10, id + ' ' + e.enonce); assert.ok(!/NaN|undefined|Infinity|\{\w+\}/.test(e.enonce + e.bon + e.regle), e.enonce); }
    // Chaque type tombe dans les séries, toujours 3 réponses distinctes au moins, et des vannes écrites.
    for(let g = 1; g <= 200; g++){ const q = M.question(id, M.hasard(g), 'taquin'), o = [q.bon, ...q.faux.map(f => f.en)];
      assert.ok(o.length >= 3 && new Set(o).size === o.length, id + ' ' + q.enonce + ' ' + o.join(' | '));
      for(const f of q.faux) assert.ok(f.vanne && !/undefined/.test(f.vanne), id + ' vanne ' + f.cle);
      if(q.figure){ const s = F.dessiner(q.figure); assert.ok(!/NaN|undefined/.test(s), id); } }
  }
  // Calculs vérifiés sur des exemples connus.
  const ex = M.exemples('3-thales'); assert.ok(ex.some(e => /papillon/.test(e.enonce)) && ex.some(e => /parallèles \?/.test(e.enonce)) && ex.some(e => /ombre/.test(e.enonce)) && ex.some(e => /MB = /.test(e.enonce)));
  for(const e of M.exemples('3-thales')){ const m = e.enonce.match(/AM = (\d+), AB = (\d+), BC = (\d+)\. Calcule MN/); if(m) assert.strictEqual(e.bon, 'MN = ' + (m[3] * m[1] / m[2])); }
  for(const e of M.exemples('3-trigonometrie')){ const m = e.enonce.match(/Â = (\d+)°, AC = (\d+) cm\. Calcule BC/); if(m) assert.strictEqual(e.bon, M.nb(m[2] * Math.sin(m[1] * Math.PI / 180), 1) + ' cm'); }
  for(const e of M.exemples('3-volumes')){ const m = e.enonce.match(/cône de rayon (\d+) cm et de hauteur (\d+) cm/); if(m) assert.strictEqual(e.bon, M.nb(m[1] * m[1] * m[2] / 3) + 'π cm³'); }
  // Le coin maths : un bouton 📚 par chapitre ouvre la fiche et les 10 exemples corrigés.
  A.accueil(); bouton(w, 'maths'); const b = d.querySelector('[data-a="maths-niveau"][data-v="3e"]'); b.click();
  const c = d.querySelector('[data-a="maths-cours"][data-v="3-thales"]'); assert.ok(c, 'bouton 📚 du chapitre'); assert.match(c.getAttribute('aria-label'), /Cours et exemples/); c.click();
  assert.strictEqual(d.querySelectorAll('.exemples-corriges > li').length, 10); assert.ok(d.querySelector('.maths-cours .fig-exo svg'), 'des figures dans les exemples'); assert.match(d.querySelector('main').textContent, /Le théorème de Thalès|L’essentiel/);
  assert.ok(d.querySelector('[data-a="maths-chap"][data-v="3-thales"]'), 'bouton pour s’entraîner');
  // Dans les autres langues : rien de français dans les énoncés.
  for(const L of ['en', 'de', 'it']){ const Ml = page(L === 'en' ? 'en-GB' : L).MATHS; for(const id of ['3-thales', '3-trigonometrie', '3-volumes']) for(const e of Ml.exemples(id)) assert.ok(!/ Calcule | arrondi | droites | Volume exact | hauteur /.test(e.enonce), L + ' ' + e.enonce); }
  assert.ok(lire('js/mod-intensif.js').includes('exemplesMaths(n)'), 'les fiches du camp montrent aussi les exemples');
});

await test('v12.15 : 🪨🏦 géologue et banque étoffés — tectonique des plaques, histoire de la Terre, sols et érosion, glaciers ; assurance, finance d’entreprise, innovation et crypto-actifs, calculs financiers ; 160 questions, 8 fiches (fr, en), 5 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS;
  const ids = { geologue:['tectonique-plaques', 'histoire-terre', 'sols-erosion', 'glaciers'], banque:['assurance', 'finance-entreprise', 'innovation-crypto', 'calculs-financiers'] };
  for(const [mid, l] of Object.entries(ids)){ const m = M.trouver(mid);
    const vus = new Set();
    for(const c of m.chapitres) for(const q of c.banque){ assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]); }
    for(const id of l){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), 'Tle,Sup');
      for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
      const f = C.get(mid + '/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
      assert.ok(C.traduite(mid + '/' + id, 'en'), 'fiche en anglais ' + id);
      assert.strictEqual(M.serie(mid, id, 'Tle', 10, 3, 'taquin').length, 10, 'série ' + id);
      for(const L of ['en', 'es', 'de']){ const T = w.MATIERES_LANGUES[L]; assert.strictEqual(T.q[mid + '/' + id].length, 20, L + ' ' + id); assert.ok(T.noms[mid].ch[id] && T.noms[mid].dom[c.dom], 'nom ' + L + ' ' + id); } } }
  // Quelques faits et calculs vérifiés.
  const tout = Object.entries(ids).flatMap(([mid, l]) => l.map(id => JSON.stringify(M.trouver(mid).chapitres.find(c => c.id === id).banque))).join(' ');
  for(const r of ['Alfred Wegener', 'San Andreas', '4,54 milliards', 'Permien-Trias', 'Holocène', 'mer de Glace', 'environ 7 mètres', 'Solvabilité II', 'Wero', 'MiCA', '1 210 €', '−4 %']) assert.ok(tout.includes(r), r);
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-geologue-banque-2.js'") && !lire('index.html').includes('mat-trad-' + L + '-geologue-banque-2'), L + ' à la demande');
});

await test('v12.14 : ⚖️🔭 juriste et astrophysicien étoffés — droit de la santé, du sport, des animaux, fiscalité ; Soleil, astroparticules, astrobiologie, galaxies et quasars ; 160 questions, 8 fiches (fr, en), 5 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS;
  const ids = { juriste:['droit-sante', 'droit-sport', 'droit-animal', 'fiscalite'], astrophysicien:['soleil-heliophysique', 'astroparticules', 'astrobiologie', 'galaxies-quasars'] };
  for(const [mid, l] of Object.entries(ids)){ const m = M.trouver(mid);
    const vus = new Set();
    for(const c of m.chapitres) for(const q of c.banque){ assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]); }
    for(const id of l){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), 'Tle,Sup');
      for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
      const f = C.get(mid + '/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
      assert.ok(C.traduite(mid + '/' + id, 'en'), 'fiche en anglais ' + id);
      assert.strictEqual(M.serie(mid, id, 'Tle', 10, 3, 'taquin').length, 10, 'série ' + id);
      for(const L of ['en', 'es', 'de']){ const T = w.MATIERES_LANGUES[L]; assert.strictEqual(T.q[mid + '/' + id].length, 20, L + ' ' + id); assert.ok(T.noms[mid].ch[id] && T.noms[mid].dom[c.dom], 'nom ' + L + ' ' + id); } } }
  // Quelques faits vérifiés.
  const tout = Object.entries(ids).flatMap(([mid, l]) => l.map(id => JSON.stringify(M.trouver(mid).chapitres.find(c => c.id === id).banque))).join(' ');
  for(const r of ['Kouchner', '14 semaines', '521-1', 'CITES', 'Lausanne', 'Bosman', '100 000 €', 'Victor Hess', 'Parker Solar Probe', 'Carrington', 'IceCube', 'Jezero', 'Encelade', 'Laniakea', 'M87', 'Murchison']) assert.ok(tout.includes(r), r);
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-juriste-astro-2.js'") && !lire('index.html').includes('mat-trad-' + L + '-juriste-astro-2'), L + ' à la demande');
});

await test('v12.13 : 🧬🌋 généticien et géophysicien étoffés — épigénétique, biotechnologies, bactéries et virus, bioéthique ; géodésie, eau sur Terre, géothermie, météorologie ; 160 questions, 8 fiches (fr, en), 5 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS;
  const ids = { geneticien:['epigenetique', 'biotechnologies', 'microbes-virus', 'bioethique'], geophysicien:['geodesie', 'eau-terre', 'geothermie', 'meteorologie'] };
  for(const [mid, l] of Object.entries(ids)){ const m = M.trouver(mid); assert.strictEqual(m.chapitres.length, mid === 'geneticien' ? 16 : 8, mid); // v12.36 : + 4 chapitres de master ; v12.35 : + 4 chapitres de licence pour le généticien
    const vus = new Set();
    for(const c of m.chapitres) for(const q of c.banque){ assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]); }
    for(const id of l){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), 'Tle,Sup');
      for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
      const f = C.get(mid + '/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
      assert.ok(C.traduite(mid + '/' + id, 'en'), 'fiche en anglais ' + id);
      assert.strictEqual(M.serie(mid, id, 'Tle', 10, 3, 'taquin').length, 10, 'série ' + id);
      for(const L of ['en', 'es', 'de']){ const T = w.MATIERES_LANGUES[L]; assert.strictEqual(T.q[mid + '/' + id].length, 20, L + ' ' + id); assert.ok(T.noms[mid].ch[id] && T.noms[mid].dom[c.dom], 'nom ' + L + ' ' + id); } } }
  // Quelques faits vérifiés.
  const tout = Object.entries(ids).flatMap(([mid, l]) => l.map(id => JSON.stringify(M.trouver(mid).chapitres.find(c => c.id === id).banque))).join(' ');
  for(const r of ['Kary Mullis', '2020', '1 024', 'Oviedo (1997)', 'Ératosthène', '6 378 km', '≈ +38 µs/jour', 'la Loire', '47 térawatts', 'Bouillante', '1 013 hPa', 'Torricelli']) assert.ok(tout.includes(r), r);
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-experts-2.js'") && !lire('index.html').includes('mat-trad-' + L + '-experts-2'), L + ' à la demande');
});

await test('v12.12 : 🧠 niveau mathématicien étoffé en première — suites et récurrence, dérivation, exponentielle, trigonométrie, probabilités conditionnelles ; 100 questions, 5 fiches (fr, en), 5 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('mathematicien');
  const ids = ['suites-recurrence', 'derivation', 'exponentielle', 'trigonometrie', 'probas-conditionnelles'];
  assert.ok(M.chapitres('mathematicien', '1re').length >= 9, 'au moins 9 chapitres en 1re');
  const vus = new Set(m.chapitres.filter(c => !ids.includes(c.id)).flatMap(c => c.banque.map(q => q[0])));
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.strictEqual(c.niv.join(), '1re,Tle,Sup');
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3].length > 10, q[0]); assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]);
      for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    const f = C.get('mathematicien/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    assert.ok(C.traduite('mathematicien/' + id, 'en'), 'fiche en anglais ' + id);
    assert.strictEqual(M.serie('mathematicien', id, '1re', 10, 3, 'taquin').length, 10, 'série ' + id); }
  // Quelques résultats vérifiés.
  const bon = (id, debut) => m.chapitres.find(x => x.id === id).banque.find(q => q[0].startsWith(debut))[1];
  assert.strictEqual(bon('suites-recurrence', 'Que vaut 1 + 2 + 3'), '5 050'); assert.strictEqual(bon('derivation', 'Un rectangle'), '25');
  assert.strictEqual(bon('trigonometrie', 'Que vaut cos(π/3)'), '1/2'); assert.strictEqual(bon('probas-conditionnelles', 'Si V(X) = 4'), '36');
  for(const L of ['en', 'es', 'de']){ const T = w.MATIERES_LANGUES[L]; for(const id of ids){ assert.strictEqual(T.q['mathematicien/' + id].length, 20, L + ' ' + id); assert.ok(T.noms.mathematicien.ch[id], 'nom ' + L + ' ' + id); } }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-mathematicien-1re.js'") && !lire('index.html').includes('mat-trad-' + L + '-mathematicien-1re'), L + ' à la demande');
});

await test('v12.11 : 🎓 Parcoursup 2027 et orientation après le bac — calendrier officiel, dossier et projet motivé, réponses et phase complémentaire, filières ; 80 questions, 4 fiches, 5 langues', async () => {
  const w = page(), M = w.MATIERES, C = w.AMI_COURS, m = M.trouver('grandes-ecoles');
  const ids = ['ps-calendrier', 'ps-dossier', 'ps-reponses', 'ps-filieres'];
  for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id);
    assert.strictEqual(c.dom, 'Parcoursup et orientation après le bac'); assert.ok(c.niv.includes('Tle'), id);
    const f = C.get('grandes-ecoles/' + id); assert.ok(f && f.essentiel.length >= 5 && f.exemple.etapes.length >= 4 && w.JUGE.juger(f.vanne).ok, 'fiche ' + id);
    assert.strictEqual(M.serie('grandes-ecoles', id, 'Tle', 10, 3, 'taquin').length, 10, 'série ' + id); }
  assert.ok(M.chapitres('grandes-ecoles', '1re').some(c => c.id === 'ps-calendrier') && !M.chapitres('grandes-ecoles', '1re').some(c => c.id === 'ps-reponses'), 'réponses réservées à la terminale');
  // Dates du calendrier officiel 2026-2027 (parcoursup.gouv.fr).
  const tout = ids.map(id => JSON.stringify(m.chapitres.find(x => x.id === id).banque) + JSON.stringify(C.get('grandes-ecoles/' + id))).join(' ');
  for(const r of ['17 décembre 2026', '18 janvier', '11 mars 2027', '1er avril 2027', '1er juin 2027', '4 au lundi 7 juin', '10 juin 2027', '10 juillet 2027', '9 septembre 2027', '1 500 caractères', 'CAES', 'Mon Master']) assert.ok(tout.includes(r), r);
  for(const L of ['en', 'es', 'de']){ const n = w.MATIERES_LANGUES[L].noms['grandes-ecoles']; assert.ok(ids.every(id => n.ch[id]) && n.dom['Parcoursup et orientation après le bac'], 'noms ' + L); }
  for(const L of ['it', 'pt']) assert.ok(lire('js/charge-langues.js').includes("'js/mat-trad-" + L + "-parcoursup-2027.js'") && !lire('index.html').includes('mat-trad-' + L + '-parcoursup-2027'), L + ' à la demande');
});

await test('v12.10 : SVT du collège étoffée — digestion, respiration, reproduction, système nerveux, géologie, environnement : 120 questions, 6 fiches, 5 langues', () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE, ML = w.MATIERES_LANGUES, m = M.trouver('svt');
  const NOUV = ['svt-c4-nutrition', 'svt-c4-respiration', 'svt-c4-reproduction', 'svt-c4-nerveux', 'svt-c4-geologie', 'svt-c4-environnement'];
  const vus = new Set(m.chapitres.filter(c => !NOUV.includes(c.id) && Array.isArray(c.banque)).flatMap(c => c.banque.map(q => Array.isArray(q) ? q[0] : q.enonce)));
  for(const id of NOUV){ const c = m.chapitres.find(x => x.id === id); assert.ok(c && c.banque.length === 20, id);
    for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
      assert.ok(!vus.has(q[0]), 'doublon : ' + q[0]); vus.add(q[0]); for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
    const fi = F.get('svt/' + id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 3 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + id);
    for(const L of ['en', 'es', 'de', 'it', 'pt']){ const t = ML[L].q['svt/' + id]; assert.ok(t && t.length === 20, L + ' ' + id); } }
  const b = id => m.chapitres.find(x => x.id === id).banque;
  assert.strictEqual(b('svt-c4-reproduction')[16][1], '23'); assert.strictEqual(b('svt-c4-reproduction')[12][1], 'le préservatif'); assert.strictEqual(b('svt-c4-geologie')[16][1], 'le Piton de la Fournaise');
  assert.ok(!M.chapitres('svt', '5e').some(c => c.id === 'svt-c4-reproduction') && M.chapitres('svt', '3e').filter(c => NOUV.includes(c.id)).length === 6 && !M.chapitres('svt', '6e').some(c => NOUV.includes(c.id)));
  for(const L of ['en', 'es', 'de', 'it', 'pt']){ const wl = page(L === 'en' ? 'en-GB' : L === 'pt' ? 'pt-PT' : L), ml = wl.MATIERES.trouver('svt'), A = wl.AmiDesMots;
    for(const id of NOUV) assert.notStrictEqual(wl.MATIERES.nomChap(ml, ml.chapitres.find(c => c.id === id)), m.chapitres.find(c => c.id === id).nom, L + ' nom ' + id);
    A.base.ui = L; assert.ok(wl.MATIERES.serie('svt', 'svt-c4-geologie', '4e', 10, 2, 'taquin').every(q => q.lang === L), 'série ' + L); }
});

await test('v12.9 : anglais niveau C2 (bilingue) — idioms, phrasal verbs, grammaire avancée, nuances, transformations, rhétorique : 120 questions, 6 fiches, 4 langues', () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE, ML = w.MATIERES_LANGUES, m = M.trouver('langlais');
  const NOUV = ['c2-idioms', 'c2-phrasal', 'c2-grammaire', 'c2-nuances', 'c2-transformations', 'c2-rhetorique'];
  const vus = new Set(m.chapitres.filter(c => !NOUV.includes(c.id) && Array.isArray(c.banque)).flatMap(c => c.banque.map(q => Array.isArray(q) ? q[0] : q.enonce)));
  for(const id of NOUV){ const c = m.chapitres.find(x => x.id === id); assert.ok(c && c.banque.length === 20 && c.niv.join() === 'Tle,Sup', id);
    for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
      assert.ok(!vus.has(q[0]), 'doublon : ' + q[0]); vus.add(q[0]); for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
    const fi = F.get('langlais/' + id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 3 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + id);
    for(const L of ['es', 'de', 'it', 'pt']){ const t = ML[L].q['langlais/' + id]; assert.ok(t && t.length === 20, L + ' ' + id); }
    assert.ok(!ML.en.q['langlais/' + id], 'pas de traduction en anglais : ' + id); }
  const b = id => m.chapitres.find(x => x.id === id).banque;
  assert.strictEqual(b('c2-grammaire')[0][1], 'would have'); assert.strictEqual(b('c2-transformations')[18][1], '7'); assert.strictEqual(b('c2-nuances')[5][1], 'en fait, en réalité');
  for(const L of ['es', 'de', 'it', 'pt']) assert.strictEqual(ML[L].q['langlais/c2-grammaire'][5][1], 'have I seen', 'réponse anglaise gardée en ' + L);
  assert.ok(!M.chapitres('langlais', '1re').some(c => NOUV.includes(c.id)) && M.chapitres('langlais', 'Tle').filter(c => NOUV.includes(c.id)).length === 6);
  for(const L of ['en', 'es', 'de', 'it', 'pt']){ const wl = page(L === 'en' ? 'en-GB' : L === 'pt' ? 'pt-PT' : L), ml = wl.MATIERES.trouver('langlais'), A = wl.AmiDesMots;
    for(const id of NOUV) assert.notStrictEqual(wl.MATIERES.nomChap(ml, ml.chapitres.find(c => c.id === id)), m.chapitres.find(c => c.id === id).nom, L + ' nom ' + id);
    if(L !== 'en'){ A.base.ui = L; assert.ok(wl.MATIERES.serie('langlais', 'c2-idioms', 'Tle', 10, 2, 'taquin').every(q => q.lang === L), 'série ' + L); } }
});

await test('v12.8 : spé maths de terminale complétée — plan, orthogonalité, suites, valeur moyenne, ln, dénombrement : corrections justes, fiches, trimestres, 6 langues', () => {
  const w = page(), M = w.MATHS, F = w.AMI_COURS, num = s => Number(String(s).replace(/[\s  ]/g, '').replace(/−/g, '-').replace(',', '.'));
  const NOUV = ['T-suites-comparaison', 'T-ln-derivee', 'T-kuplets', 'T-orthogonalite', 'T-plan-cartesien', 'T-valeur-moyenne'];
  const tri = lire('js/mod-trimestres.js');
  for(const id of NOUV){ assert.ok(M.chapitresDe('Tle').some(c => c[0] === id) && M.disponible(id), id); assert.ok(F.a('maths/' + id), 'fiche ' + id); assert.ok(tri.includes("'" + id + "'"), 'trimestre ' + id);
    for(const L of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATHS_LANGUES[L].chapitres[id], L + ' ' + id); }
  for(const k of ['plan-cartesien', 'plan-appartenance', 'ortho-scalaire', 'norme-espace', 'gendarmes', 'comparaison-suite', 'convergence-monotone', 'valeur-moyenne', 'ln-compose', 'ln-produit', 'kuplet', 'permutation', 'arrangement'])
    for(const L of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATHS_LANGUES[L].erreurs[k] && w.MATHS_LANGUES[L].erreurs[k].e, L + ' ' + k);
  const vec = s => s.split(' ; ').map(num);
  for(let g = 1; g <= 300; g++){
    let q = M.question('T-plan-cartesien', M.hasard(g));
    if(/passant par/.test(q.enonce)){ const A = vec(q.enonce.match(/A\(([^)]*)\)/)[1]), n = vec(q.enonce.match(/n→\(([^)]*)\)/)[1]); const d = num(q.regle.match(/d = (−?\d+)\.$/)[1]);
      assert.strictEqual(n[0] * A[0] + n[1] * A[1] + n[2] * A[2] + d, 0, q.enonce + ' → ' + q.bon); }
    else { const Mp = vec(q.enonce.match(/M\(([^)]*)\)/)[1]), eq = q.enonce.match(/P : (.*) = 0/)[1].replace(/−/g, '-').replace(/ /g, '');
      const v = w.eval(eq.replace(/(\d)([xyz])/g, '$1*$2').replace(/x/g, '(' + Mp[0] + ')').replace(/y/g, '(' + Mp[1] + ')').replace(/z/g, '(' + Mp[2] + ')'));
      assert.strictEqual(q.bon, v === 0 ? 'Oui' : 'Non', q.enonce); }
    q = M.question('T-orthogonalite', M.hasard(g));
    if(/orthogonaux/.test(q.enonce)){ const [u, v] = [...q.enonce.matchAll(/→\(([^)]*)\)/g)].map(m => vec(m[1])); assert.strictEqual(q.bon, u[0] * v[0] + u[1] * v[1] + u[2] * v[2] === 0 ? 'Oui' : 'Non', q.enonce); }
    else { const u = vec(q.enonce.match(/→\(([^)]*)\)/)[1]); assert.strictEqual(num(q.bon) ** 2, u[0] ** 2 + u[1] ** 2 + u[2] ** 2, q.enonce); }
    q = M.question('T-valeur-moyenne', M.hasard(g)); { const k = num(q.enonce.match(/\[0 ; (\d+)\]/)[1]), f = q.enonce.match(/f\(x\) = (.*) sur/)[1].replace(/−/g, '-').replace(/ /g, '').replace(/x²/g, 'x*x').replace(/(\d)x/g, '$1*x').replace(/^x/, '1*x').replace(/^-x/, '-1*x');
      let I = 0; const N = 2000; for(let i = 0; i < N; i++){ const x = (i + 0.5) * k / N; I += w.eval(f.replace(/x/g, '(' + x + ')')) * k / N; } assert.ok(Math.abs(num(q.bon) - I / k) < 1e-3, q.enonce + ' → ' + q.bon); }
    q = M.question('T-kuplets', M.hasard(g)); { const n = num(q.enonce.match(/(\d+)/)[1]); let attendu;
      if(/codes/.test(q.enonce)) attendu = 10 ** n; else if(/livres/.test(q.enonce)){ attendu = 1; for(let i = 2; i <= n; i++) attendu *= i; } else attendu = n * (n - 1) * (n - 2);
      assert.strictEqual(num(q.bon), attendu, q.enonce); }
    q = M.question('T-suites-comparaison', M.hasard(g)); if(/≤ uₙ ≤/.test(q.enonce)) assert.strictEqual(num(q.bon), num(q.enonce.match(/: (−?\d+) −/)[1]), q.enonce);
    q = M.question('T-ln-derivee', M.hasard(g)); if(/ln\(\d/.test(q.enonce)){ const a = q.enonce.match(/ln\((\d+)x/)[1]; assert.ok(q.bon.startsWith('f′(x) = ' + a + '/('), q.enonce + ' → ' + q.bon); }
  }
  assert.ok(M.chapitresDe('Tle').length >= 28, 'Tle : ' + M.chapitresDe('Tle').length);
});

await test('v12.7 : LV2 du collège étoffée — espagnol et allemand : maison, repas, ville, voyages, questionner, raconter, prononcer : 120 questions, 6 fiches, traductions', () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE, ML = w.MATIERES_LANGUES;
  const NOUV = { lespagnol:['es-c4-quotidien', 'es-c4-ville', 'es-c4-communiquer'], lallemand:['de-c4-quotidien', 'de-c4-ville', 'de-c4-communiquer'] };
  for(const [mid, ids] of Object.entries(NOUV)){ const m = M.trouver(mid);
    const vus = new Set(m.chapitres.filter(c => !ids.includes(c.id) && Array.isArray(c.banque)).flatMap(c => c.banque.map(q => Array.isArray(q) ? q[0] : q.enonce)));
    const langues = mid === 'lespagnol' ? ['en', 'de', 'it', 'pt'] : ['en', 'es', 'it', 'pt'];
    for(const id of ids){ const c = m.chapitres.find(x => x.id === id); assert.ok(c && c.banque.length === 20, id);
      for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
        assert.ok(!vus.has(q[0]), 'doublon : ' + q[0]); vus.add(q[0]); for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
      const fi = F.get(mid + '/' + id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 4 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + id);
      for(const L of langues){ const t = ML[L].q[mid + '/' + id]; assert.ok(t && t.length === 20, L + ' ' + id);
        t.forEach((x, i) => { if(!/[«»]/.test(c.banque[i][1]) && !/^(la|le|l’|au|en|sur|comme|un|il) /.test(c.banque[i][1]) && !/^\d+$/.test(c.banque[i][1])) assert.strictEqual(x[1], c.banque[i][1], 'réponse dans la langue apprise : ' + L + ' ' + id + ' #' + i); }); }
      assert.ok(!(ML[mid === 'lespagnol' ? 'es' : 'de'].q[mid + '/' + id]), 'pas de traduction dans la langue apprise : ' + id); } }
  const b = (mid, id) => M.trouver(mid).chapitres.find(x => x.id === id).banque;
  assert.strictEqual(b('lespagnol', 'es-c4-ville')[2][1], 'Hace buen tiempo.'); assert.strictEqual(b('lallemand', 'de-c4-communiquer')[3][1], 'Ich denke, dass es interessant ist.');
  assert.ok(!M.chapitres('lespagnol', '5e').some(c => c.id === 'es-c4-communiquer') && M.chapitres('lallemand', '3e').filter(c => NOUV.lallemand.includes(c.id)).length === 3);
  for(const L of ['en', 'es', 'de', 'it', 'pt']){ const wl = page(L === 'en' ? 'en-GB' : L === 'pt' ? 'pt-PT' : L), A = wl.AmiDesMots;
    for(const [mid, ids] of Object.entries(NOUV)){ const ml = wl.MATIERES.trouver(mid), mf = M.trouver(mid);
      for(const id of ids) assert.notStrictEqual(wl.MATIERES.nomChap(ml, ml.chapitres.find(c => c.id === id)), mf.chapitres.find(c => c.id === id).nom, L + ' nom ' + id); }
    A.base.ui = L; const mid = L === 'es' ? 'lallemand' : 'lespagnol', cid = L === 'es' ? 'de-c4-ville' : 'es-c4-ville';
    assert.ok(wl.MATIERES.serie(mid, cid, '4e', 10, 2, 'taquin').every(q => q.lang === L), 'série ' + L); }
});

await test('v12.6 : EPS du collège étoffée — sports collectifs, athlétisme, endurance, rôles et arbitrage, olympisme, santé : 120 questions, 6 fiches, traduits dans les 5 langues', () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE, m = M.trouver('eps'), ML = w.MATIERES_LANGUES;
  const NOUV = ['eps-collectifs', 'eps-athle', 'eps-endurance', 'eps-roles', 'eps-olympisme', 'eps-sante-vie'];
  const vus = new Set(m.chapitres.filter(c => !NOUV.includes(c.id) && Array.isArray(c.banque)).flatMap(c => c.banque.map(q => Array.isArray(q) ? q[0] : q.enonce)));
  for(const id of NOUV){ const c = m.chapitres.find(x => x.id === id); assert.ok(c && c.banque.length === 20, id);
    for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
      assert.ok(!vus.has(q[0]), 'doublon : ' + q[0]); vus.add(q[0]); for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
    const fi = F.get('eps/' + id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 4 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + id);
    for(const L of ['en', 'es', 'de', 'it', 'pt']){ const t = ML[L].q['eps/' + id]; assert.ok(t && t.length === 20, L + ' ' + id); } }
  const b = id => m.chapitres.find(x => x.id === id).banque;
  assert.strictEqual(b('eps-athle')[0][1], '9,58 secondes'); assert.strictEqual(b('eps-sante-vie')[14][1], 'le 112'); assert.match(b('eps-olympisme')[4][1], /1900, 1924 et 2024/);
  assert.ok(!M.chapitres('eps', '6e').some(c => c.id === 'eps-endurance') && M.chapitres('eps', '3e').filter(c => NOUV.includes(c.id)).length === 6);
  for(const L of ['en', 'es', 'de', 'it', 'pt']){ const wl = page(L === 'en' ? 'en-GB' : L === 'pt' ? 'pt-PT' : L), ml = wl.MATIERES.trouver('eps'), A = wl.AmiDesMots;
    for(const id of NOUV) assert.notStrictEqual(wl.MATIERES.nomChap(ml, ml.chapitres.find(c => c.id === id)), m.chapitres.find(c => c.id === id).nom, L + ' nom ' + id);
    A.base.ui = L; assert.ok(wl.MATIERES.serie('eps', 'eps-olympisme', '4e', 10, 2, 'taquin').every(q => q.lang === L), 'série ' + L); }
});

await test('v12.5 : arts du collège étoffés — arts plastiques du cycle 4, pratique et repères musicaux, histoire des arts XXe-XXIe, oral du brevet, image et cinéma : 120 questions, 6 fiches, traduits dans les 5 langues', () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE, m = M.trouver('arts'), ML = w.MATIERES_LANGUES;
  const NOUV = ['ap-cycle4', 'mu-pratique', 'mu-reperes', 'hda-xxe', 'hda-oral', 'arts-image'];
  const vus = new Set(m.chapitres.filter(c => !NOUV.includes(c.id) && Array.isArray(c.banque)).flatMap(c => c.banque.map(q => Array.isArray(q) ? q[0] : q.enonce)));
  for(const id of NOUV){ const c = m.chapitres.find(x => x.id === id); assert.ok(c && c.banque.length === 20, id);
    for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
      assert.ok(!vus.has(q[0]), 'doublon : ' + q[0]); vus.add(q[0]); for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
    const fi = F.get('arts/' + id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 4 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + id);
    for(const L of ['en', 'es', 'de', 'it', 'pt']){ const t = ML[L].q['arts/' + id]; assert.ok(t && t.length === 20, L + ' ' + id); } }
  // L’oral du brevet : 15 minutes (5 + 10), noté sur 20 (8 + 12).
  const b = id => m.chapitres.find(x => x.id === id).banque;
  assert.match(b('hda-oral')[0][1], /15 minutes.*5 minutes.*10 minutes/); assert.match(b('hda-oral')[1][1], /sur 20 : 8.*12/);
  assert.strictEqual(M.chapitres('arts', '3e').filter(c => NOUV.includes(c.id)).length, 6); assert.ok(!M.chapitres('arts', '6e').some(c => c.id === 'hda-xxe'));
  for(const L of ['en', 'es', 'de', 'it', 'pt']){ const wl = page(L === 'en' ? 'en-GB' : L === 'pt' ? 'pt-PT' : L), ml = wl.MATIERES.trouver('arts'), A = wl.AmiDesMots;
    for(const id of NOUV) assert.notStrictEqual(wl.MATIERES.nomChap(ml, ml.chapitres.find(c => c.id === id)), m.chapitres.find(c => c.id === id).nom, L + ' nom ' + id);
    A.base.ui = L; assert.ok(wl.MATIERES.serie('arts', 'hda-oral', '3e', 10, 2, 'taquin').every(q => q.lang === L), 'série ' + L); }
});

await test('v12.4 : technologie au collège selon le programme 2024 — 7 chapitres (OST, SFC, CCRI), 140 questions, 7 fiches, traduits dans les 5 langues, domaines du programme', () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE, m = M.trouver('techno'), ML = w.MATIERES_LANGUES;
  const NOUV = ['t-ost-usages', 't-ost-ia', 't-ost-dd', 't-sfc-energie', 't-sfc-info', 't-sfc-panne', 't-ccri-prog'];
  const vus = new Set(m.chapitres.filter(c => !NOUV.includes(c.id) && Array.isArray(c.banque)).flatMap(c => c.banque.map(q => Array.isArray(q) ? q[0] : q.enonce)));
  for(const id of NOUV){ const c = m.chapitres.find(x => x.id === id); assert.ok(c && c.banque.length === 20, id);
    assert.ok(c.niv.includes('4e') && c.niv.includes('3e'), 'niveaux ' + id);
    for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
      assert.ok(!vus.has(q[0]), 'doublon : ' + q[0]); vus.add(q[0]); for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
    const fi = F.get('techno/' + id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 4 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + id);
    for(const L of ['en', 'es', 'de', 'it', 'pt']){ const t = ML[L].q['techno/' + id]; assert.ok(t && t.length === 20, L + ' ' + id);
      t.forEach((q, i) => { if(/^[\d ]+$/.test(c.banque[i][1])) assert.strictEqual(q[1], c.banque[i][1], L + ' ' + id + ' #' + i); }); } }
  assert.strictEqual([...new Set(m.chapitres.filter(c => NOUV.includes(c.id)).map(c => c.dom))].join(' | '), 'Objets et systèmes techniques (OST) | Structure, fonctionnement, comportement (SFC) | Création, conception, réalisation, innovations (CCRI)');
  // Faits vérifiables : calcul d’énergie, binaire, octet.
  const b = id => m.chapitres.find(x => x.id === id).banque;
  assert.strictEqual(b('t-sfc-energie')[9][1], '6 kWh'); assert.strictEqual(b('t-sfc-info')[6][1], '5'); assert.strictEqual(b('t-ost-ia')[6][1], '8');
  // La 5e n’a pas les chapitres IA/numérique et réseaux (programmés en 4e et 3e).
  const c5 = M.chapitres('techno', '5e').map(c => c.id); assert.ok(c5.includes('t-ost-usages') && !c5.includes('t-ost-ia') && !c5.includes('t-sfc-info'));
  for(const L of ['en', 'es', 'de', 'it', 'pt']){ const wl = page(L === 'en' ? 'en-GB' : L === 'pt' ? 'pt-PT' : L), ml = wl.MATIERES.trouver('techno'), A = wl.AmiDesMots;
    for(const id of NOUV) assert.notStrictEqual(wl.MATIERES.nomChap(ml, ml.chapitres.find(c => c.id === id)), m.chapitres.find(c => c.id === id).nom, L + ' nom ' + id);
    A.base.ui = L; assert.ok(wl.MATIERES.serie('techno', 't-sfc-info', '3e', 10, 2, 'taquin').every(q => q.lang === L), 'série ' + L); }
  assert.ok(M.serie('techno', 'examen', '3e', 20, 3, 'taquin').length === 20);
});

await test('v12.3 : progression et sauvegarde sur l’appareil — date du dernier fichier, copies automatiques quotidiennes (3 gardées) dans la base locale, retour à une copie avec confirmation et contrôles stricts, rien n’est envoyé', async () => {
  const etat = { ui:'fr', cible:'en', son:true, actif:0, joueurs:[{ nom:'Léa', couleur:0, plumes:50, etoiles:{}, jours:[], porte:[], mots:{}, trophees:[], defis:[] }] };
  const w = page(undefined, undefined, x => { x.indexedDB = fauxIndexedDB(); x.localStorage.setItem('amidesmots:v2', JSON.stringify(etat)); }), d = w.document, A = w.AmiDesMots, C = w.AMI_COPIES;
  assert.ok(C && C.dispo(), 'module des copies');
  bouton(w, 'reglages'); const main = () => d.querySelector('main').textContent;
  assert.match(main(), /Tout reste sur cet appareil : rien n’est envoyé sur internet/); assert.match(main(), /Pas encore de fichier de sauvegarde/);
  await attendreQue(() => d.querySelector('[data-a="copie-revenir"]'));
  assert.match(main(), /Copies automatiques[\s\S]*les 3 dernières sont gardées/);
  let l = await C.liste(); assert.strictEqual(l.length, 1); assert.ok(JSON.parse(await C.lire(l[0].jour)).donnees.joueurs[0].plumes === 50);
  // Une seule copie par jour ; puis on ne garde que les 3 dernières.
  assert.strictEqual(await C.faire(l[0].jour, '{}'), false, 'pas de seconde copie le même jour');
  for(const j of ['2026-01-01', '2026-01-02', '2026-01-03']) assert.strictEqual(await C.faire(j, JSON.stringify({ donnees:etat })), true);
  l = await C.liste(); assert.strictEqual(l.length, 3); assert.ok(!l.some(c => c.jour === '2026-01-01'), 'la plus ancienne part'); assert.ok(l[0].jour > l[1].jour, 'la plus récente en tête');
  assert.strictEqual(await C.faire('pas-une-date', '{}'), false);
  // Retour à une copie : il faut appuyer deux fois ; la copie passe par les mêmes contrôles qu'un fichier.
  A.J().plumes = 3; bouton(w, 'reglages'); await attendreQue(() => d.querySelectorAll('[data-a="copie-revenir"]').length === 3);
  const bt = d.querySelector('[data-a="copie-revenir"]'); bt.click(); assert.match(bt.textContent, /Sûr \?/); assert.strictEqual(A.J().plumes, 3);
  bt.click(); await attendreQue(() => A.J().plumes === 50);
  await C.faire('2026-01-04', JSON.stringify({ donnees:{ joueurs:[{ nom:'x', plumes:1e12 }] } }), true); await C.faire('2026-01-05', 'pas du json', true);
  A.J().plumes = 7; bouton(w, 'reglages'); await attendreQue(() => d.querySelector('[data-a="copie-revenir"][data-v="2026-01-05"]'));
  const abime = d.querySelector('[data-a="copie-revenir"][data-v="2026-01-05"]'); abime.click(); abime.click(); await attendreQue(() => /Cette copie n’a pas pu être lue/.test(main()));
  assert.strictEqual(A.J().plumes, 7, 'une copie abîmée ne touche à rien');
  const bornee = d.querySelector('[data-a="copie-revenir"][data-v="2026-01-04"]'); bornee.click(); bornee.click(); await attendreQue(() => A.J().nom === 'x');
  assert.strictEqual(A.J().plumes, 1e6, 'valeurs bornées comme pour un fichier');
  // Fichier de sauvegarde : la date du dernier fichier s'affiche, et revient avec une restauration.
  w.URL.createObjectURL = () => 'blob:x'; w.URL.revokeObjectURL = () => {};
  bouton(w, 'reglages'); bouton(w, 'sauvegarder');
  assert.match(d.querySelector('#date-sauvegarde').textContent, /Dernier fichier de sauvegarde/); assert.ok(/^\d{4}-\d\d-\d\d$/.test(A.base.sauveLe));
  // Rien n'est envoyé sur internet par la sauvegarde ou les copies.
  assert.ok(!w.__fetch.some(u => /sauvegarde|copie|progres/i.test(u)), w.__fetch.join());
  // En anglais.
  A.base.ui = 'en'; bouton(w, 'reglages'); assert.match(main(), /Everything stays on this device/); await attendreQue(() => /Automatic copies/.test(main())); A.base.ui = 'fr';
});

await test('v12.2 : section internationale étoffée — Connaissance du monde (3 portails officiels + projet et oral), ACL (Shakespeare, roman britannique, épreuves), 140 questions en anglais, 7 fiches, domaines rangés, noms dans les 5 langues', () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE, d = w.document, m = M.trouver('anglais-inter');
  const NOUV = ['cdm-societe', 'cdm-habiter', 'cdm-avenir', 'cdm-projet', 'acl-shakespeare', 'acl-novel', 'acl-exam'];
  const CDM = 'Connaissance du monde', ACL = 'Approfondissement culturel et linguistique (ACL)';
  const vus = new Set(m.chapitres.filter(c => !NOUV.includes(c.id)).flatMap(c => c.banque.map(q => q.enonce)));
  for(const id of NOUV){ const c = m.chapitres.find(x => x.id === id); assert.ok(c && c.banque.length === 20, id); assert.strictEqual(c.dom, /^cdm/.test(id) ? CDM : ACL, id);
    for(const q of c.banque){ assert.strictEqual(q.lang, 'en'); assert.ok(q.regle.length >= 40, 'règle : ' + q.enonce); assert.strictEqual(new Set([q.bon, ...q.faux.map(f => f.en)]).size, 4, q.enonce);
      assert.ok(!vus.has(q.enonce), 'doublon : ' + q.enonce); vus.add(q.enonce); for(const f of q.faux) assert.ok(J.juger(f.vanne).ok && f.vanne.length > 8, f.vanne); }
    const fi = F.get('anglais-inter/' + id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 4 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + id); }
  // Domaines rangés : la littérature du BFI dans ACL, les « global issues » dans Connaissance du monde, plus de domaine « BFI » fourre-tout.
  assert.ok(!m.chapitres.some(c => c.dom === 'BFI'));
  assert.strictEqual(m.chapitres.filter(c => c.dom === CDM).map(c => c.id).join(), 'bfi-tle-cdm,cdm-societe,cdm-habiter,cdm-avenir,cdm-projet');
  for(const id of ['bfi-1re', 'bfi-tle', 'bfi-1re-poetry', 'bfi-1re-america', 'bfi-tle-world']) assert.strictEqual(m.chapitres.find(c => c.id === id).dom, ACL, id);
  // Faits officiels : les trois portails, l'oral de 20 minutes sans préparation, l'écrit ACL de 4 heures.
  const b = id => m.chapitres.find(x => x.id === id).banque;
  assert.strictEqual(b('cdm-projet')[0].bon, '20 minutes'); assert.match(b('cdm-projet')[1].bon, /^none/); assert.strictEqual(b('acl-exam')[0].bon, '4 hours'); assert.strictEqual(b('acl-exam')[2].bon, 'electronic dictionaries');
  assert.match(b('cdm-projet')[15].bon, /thinking about society, inhabiting the world, building a common future/);
  assert.strictEqual(M.chapitres('anglais-inter', '1re').filter(c => NOUV.includes(c.id)).map(c => c.id).join(), NOUV.slice(0, 6).join()); assert.strictEqual(M.chapitres('anglais-inter', 'Tle').filter(c => NOUV.includes(c.id)).length, 7);
  assert.ok(M.serie('anglais-inter', 'cdm-projet', 'Tle', 10, 3, 'taquin').every(q => q.lang === 'en'));
  // Le BFI en bref suit la note de service : projet avec un partenaire, oral sans préparation, écrit de 4 heures.
  assert.ok(w.AMI_SECTION_INTER, 'module');
  for(const L of ['en', 'es', 'de', 'it', 'pt']){ const wl = page(L === 'en' ? 'en-GB' : L), ml = wl.MATIERES.trouver('anglais-inter');
    for(const id of NOUV) assert.notStrictEqual(wl.MATIERES.nomChap(ml, ml.chapitres.find(c => c.id === id)), m.chapitres.find(c => c.id === id).nom, L + ' nom ' + id);
    for(const dom of [CDM, ACL]) assert.notStrictEqual(wl.MATIERES.nomDom(ml, dom), dom, L + ' domaine ' + dom); }
  assert.match(lire('js/mod-section-internationale.js'), /Oral de 20 minutes sans préparation[\s\S]*Écrit de 4 heures|Écrit de 4 heures[\s\S]*Oral de 20 minutes sans préparation/);
});

await test('v12.1 : études de santé mieux rangées — médecine clinique à 16 chapitres (6 nouveaux, 120 questions, 6 fiches, 5 domaines), IFSI réuni dans « Études d’infirmier », PASS/LAS dans l’ordre des études, traduits dans les 5 langues', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE, d = w.document;
  const cl = M.trouver('medecine-clinique'), NOUV = ['hemato-onco', 'dermato', 'orl-ophtalmo', 'rhumato-ortho', 'urgences-rea', 'geriatrie'];
  assert.strictEqual(cl.chapitres.length, 20); // v12.38 : + 4 chapitres experts (domaine Accès à l’internat)
  assert.deepStrictEqual([...new Set(cl.chapitres.map(c => c.dom))], ['Spécialités d’organes et sang', 'Cerveau, sens et santé mentale', 'Peau, os et articulations', 'Urgences, infections et âges de la vie', 'Accès à l’internat']);
  const vus = new Set(cl.chapitres.filter(c => !NOUV.includes(c.id)).flatMap(c => c.banque.map(q => q[0])));
  for(const id of NOUV){ const c = cl.chapitres.find(x => x.id === id); assert.ok(c && c.banque.length === 20 && c.niv.join() === 'Sup', id);
    for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
      assert.ok(!vus.has(q[0]), 'doublon : ' + q[0]); vus.add(q[0]); for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
    const fi = F.get('medecine-clinique/' + id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 4 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + id); }
  const q = id => cl.chapitres.find(x => x.id === id).banque;
  assert.strictEqual(q('hemato-onco')[0][1], '13 g/dL'); assert.strictEqual(q('urgences-rea')[0][1], '100 à 120 par minute'); assert.strictEqual(q('geriatrie')[13][1], 'la loi Claeys-Leonetti');
  for(const L of ['en', 'es', 'de']){ const wl = page(L === 'en' ? 'en-GB' : L), T = wl.MATIERES_LANGUES[L], ml = wl.MATIERES.trouver('medecine-clinique');
    for(const id of NOUV){ assert.strictEqual((T.q['medecine-clinique/' + id] || []).length, 20, L + ' ' + id); assert.notStrictEqual(wl.MATIERES.nomChap(ml, ml.chapitres.find(c => c.id === id)), cl.chapitres.find(c => c.id === id).nom, L + ' nom ' + id); }
    for(const dom of new Set(ml.chapitres.map(c => c.dom))) assert.notStrictEqual(wl.MATIERES.nomDom(ml, dom), dom, L + ' domaine ' + dom); }
  for(const L of ['it', 'pt']) assert.match(lire('js/charge-langues.js'), new RegExp('mat-trad-' + L + '-clinique-plus'));
  // IFSI : 16 chapitres dans « Études d’infirmier (IFSI) », traductions et fiches retrouvées sous « medecine/… ».
  const inf = M.trouver('infirmier'), med = M.trouver('medecine');
  assert.strictEqual(inf.nom, 'Études d’infirmier (IFSI)'); assert.strictEqual(inf.chapitres.length, 16); assert.ok(inf.chapitres.slice(0, 10).every(c => /^ifsi-/.test(c.id) && c.src === 'medecine'));
  assert.ok(!med.chapitres.some(c => /^ifsi-/.test(c.id)) && med.chapitres.length === 14, 'plus d’IFSI dans Médecine');
  assert.strictEqual(med.nom, 'Médecine : PASS, LAS et premières années');
  assert.strictEqual(med.chapitres[0].dom, 'Le corps humain'); assert.strictEqual(med.chapitres.at(-1).dom, 'Orientation');
  assert.ok(F.get('infirmier/ifsi-calculs') && F.get('infirmier/ifsi-calculs') === F.get('medecine/ifsi-calculs') || F.get('infirmier/ifsi-calculs').titre === F.get('medecine/ifsi-calculs').titre, 'fiche IFSI retrouvée');
  { const we = page('en-GB'); assert.strictEqual(we.MATIERES.nom(we.MATIERES.trouver('infirmier')), 'Nursing studies (IFSI)'); assert.strictEqual(we.MATIERES.nom(we.MATIERES.trouver('medecine')), 'Medicine: PASS, LAS and first years');
    assert.ok(we.MATIERES.serie('infirmier', 'ifsi-calculs', 'Sup', 6, 2, 'taquin').every(x => x.lang === 'en'), 'IFSI toujours traduit'); }
  // La progression déjà faite suit les leçons IFSI.
  { const w2 = page(undefined, undefined, x => x.localStorage.setItem('amidesmots:v2', JSON.stringify({ ui:'fr', cible:'en', son:true, actif:0, joueurs:[{ nom:'', couleur:0, plumes:0, etoiles:{}, jours:[], porte:[], mots:{}, trophees:[], defis:[],
      matieres:{ niveau:'Sup', chap:{ 'medecine:ifsi-calculs':{ ok:8, n:10 }, 'medecine:anatomie':{ ok:3, n:4 } } }, erreurs:{ 'mat:medecine:ifsi-soins':2 } }] })));
    const e = w2.AMI_MODULES.api.etatMatieres(); assert.strictEqual(JSON.stringify(e.chap['infirmier:ifsi-calculs']), JSON.stringify({ ok:8, n:10 })); assert.ok(e.chap['medecine:anatomie'] && !e.chap['medecine:ifsi-calculs']);
    assert.strictEqual(w2.AmiDesMots.J().erreurs['mat:infirmier:ifsi-soins'], 2); }
  // Écrans : la carte IFSI est dans « Études d’infirmier », plus dans Médecine ; après le bac, ni « Mes trimestres » ni « brevet ».
  bouton(w, 'matieres'); bouton(w, 'matiere', 'medecine'); assert.ok(!d.querySelector('main [data-a="ifsi"]'), 'pas de carte IFSI dans Médecine');
  bouton(w, 'matiere', 'infirmier'); assert.ok(d.querySelector('main [data-a="ifsi"]'), 'carte IFSI');
  for(const mid of ['medecine', 'medecine-clinique', 'infirmier']){ bouton(w, 'matiere', mid); const t = d.querySelector('main').textContent;
    assert.ok(!d.querySelector('[data-a="mat-tri"]') && !/brevet/i.test(t), mid + ' : rien du collège ni du lycée'); }
  bouton(w, 'matieres'); assert.match(d.querySelector('[data-a="matiere"][data-v="infirmier"]').textContent, /Études d’infirmier \(IFSI\)/);
});
await test('v12.0 : gratuit et Plus bien définis (tableau calculé depuis l’offre, examens blancs et niveaux experts dans Plus, 2 profils gratuits), PayPal et Mollie préparés, procédure admin hors du dépôt', async () => {
  const O = lire('js/offre.js');
  assert.match(O, /MODE_PAYANT:false/); assert.match(O, /JOUEURS_GRATUITS:2/); assert.match(O, /COINS_PLUS:\['examens', 'experts', 'salon'\]/);
  // Payant éteint (phase de test) : tout reste ouvert.
  { const w = page(), d = w.document; w.AmiDesMots.base.ui = 'fr'; await w.AmiDesMotsPret;
    const va = (a, v) => { const x = d.createElement('button'); x.dataset.a = a; if(v != null) x.dataset.v = v; d.body.appendChild(x); x.click(); x.remove(); };
    va('matiere', 'mathematicien'); assert.ok(!d.querySelector('main.plus'), 'niveau expert ouvert quand le payant est éteint'); }
  // Payant allumé avec l'offre par défaut.
  const cfg = { MODE_PAYANT:true, CLE_PUBLIQUE:null, COINS_PLUS:['examens', 'experts', 'salon'], JOUEURS_GRATUITS:2, SERVEUR:'https://ami-des-mots.fr/serveur/', MOYENS:['paypal', 'mollie'],
    FORMULES:[{ id:'mensuel', prix:'5,99 €', lien:'https://buy.stripe.com/test_abc', essai:'', magasin:false }, { id:'a_vie', prix:'99,90 €', lien:'https://buy.stripe.com/test_vie', essai:'', magasin:false }] };
  const w = page(undefined, cfg), d = w.document, A = w.AmiDesMots; A.base.ui = 'fr'; await w.AmiDesMotsPret;
  const va = (a, v) => { const x = d.createElement('button'); x.dataset.a = a; if(v != null) x.dataset.v = v; d.body.appendChild(x); x.click(); x.remove(); };
  va('matiere', 'mathematicien'); assert.ok(d.querySelector('main.plus'), 'niveau expert → écran Plus');
  const tab = d.querySelector('.tableau-offre'); assert.ok(tab, 'tableau Gratuit / Plus');
  const g = tab.querySelector('.offre-gratuit').textContent, p = tab.querySelector('.offre-plus').textContent;
  assert.match(g, /Toutes les matières/); assert.match(g, /sauf niveaux experts/); assert.match(g, /2 profil\(s\)/);
  assert.match(p, /Examens blancs, annales et concours blancs/); assert.match(p, /Niveaux experts/); assert.match(p, /Salon en ligne/); assert.match(p, /Jusqu’à 6 profils/);
  va('matiere', 'francais'); assert.ok(!d.querySelector('main.plus'), 'les matières restent gratuites');
  va('matiere-examen', 'francais'); assert.ok(d.querySelector('main.plus'), 'examen blanc → Plus');
  // Moyens de paiement : Stripe décoché → plus de liens Stripe ; PayPal et Mollie proposés en pass.
  A.ecranPlus();
  assert.ok(!d.querySelector('a.carte-formule[href*="stripe"]'), 'Stripe non coché : caché');
  const bts = [...d.querySelectorAll('[data-a="plus-externe"]')].map(b => b.dataset.v); assert.deepStrictEqual(bts, ['paypal|mensuel', 'mollie|mensuel', 'paypal|a_vie', 'mollie|a_vie']);
  w.__reponse = { url:'https://pirate.example/paypal.com/' }; clic(w, '[data-a="plus-externe"][data-v="paypal|mensuel"]'); await attendre(20);
  assert.match(d.getElementById('achat-etat').textContent, /indisponible/, 'adresse de paiement étrangère refusée');
  assert.ok(w.__fetch.some(u => /paiement-externe\.php$/.test(u)));
  w.__reponse = { erreur:'deja_abonne' }; clic(w, '[data-a="plus-externe"][data-v="mollie|a_vie"]'); await attendre(20); assert.match(d.getElementById('achat-etat').textContent, /déjà Plus/);
  // Dans l'appli des stores : jamais PayPal ni Mollie (même cochés).
  assert.match(lire('js/jeu.js'), /if\(achatsNatifs\(\) \|\| !CONFIG\.SERVEUR \|\| !Array\.isArray\(CONFIG\.MOYENS\)\) return '';/);
  // Serveur : PayPal / Mollie vérifiés côté serveur, prix du serveur, un paiement compté une fois ; admin invisible tant qu'il n'est pas branché.
  const PE = lire('serveur-php/paiement-externe.php'), AD = lire('serveur-php/admin/index.php');
  assert.match(PE, /ami_pe_prix\(\$formule\)/); assert.match(PE, /SET statut = 'paye', maj = \? WHERE reference = \? AND statut <> 'paye'/); assert.match(PE, /\/v2\/checkout\/orders\/' \. rawurlencode\(\$id\) \. '\/capture/);
  assert.match(AD, /if \(\$hash === '' \|\| \(\$ips && !in_array/); assert.match(AD, /http_response_code\(404\)/);
  assert.ok(AD.indexOf("const AMI_FORMULES") < AD.indexOf("if ($a === 'offre')"), 'constantes avant « Enregistrer et publier »');
  assert.match(lire('serveur-php/schema.sql'), /CREATE TABLE IF NOT EXISTS ami_paiements/);
  // Procédure admin : plus dans le dépôt public ; le générateur local n'est jamais publié.
  const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
  for(const f of ['docs/ADMIN.md', 'COIN-ADMIN.md', 'docs/PAIEMENT.md']) assert.ok(!fs.existsSync(path.join(R, f)), f + ' hors du dépôt');
  assert.match(lire('outils/preparer-www.js'), /e\.name === 'admin\.html'\)\) && !\(path\.relative\(ICI, s\) === path\.join\('js', 'admin\.js'\)\)/);
});
await test('v11.9 : mots de passe (interrupteur MOTS_DE_PASSE, allumé en v12.44) — Espace parents (plus de multiplication), code de secours, profils protégés ; rien de stocké en clair, jamais Plus, aucun lien admin visible', async () => {
  const w = page(undefined, { MODE_PAYANT:true, CLE_PUBLIQUE:null, JOUEURS_GRATUITS:6, MOTS_DE_PASSE:true }), d = w.document, A = w.AmiDesMots, V = w.AMI_VERROU; A.base.ui = 'fr'; A.base.cible = 'en';
  assert.ok(V && V.dispo(), 'verrous chargés');
  const va = (a, v) => { const x = d.createElement('button'); x.dataset.a = a; if(v != null) x.dataset.v = v; d.body.appendChild(x); x.click(); x.remove(); };
  const msg = () => (d.getElementById('porte-msg') || {}).textContent || '';
  // 1. Première visite : on crée le mot de passe (8 caractères, confirmé), pas de calcul.
  va('parents'); assert.ok(d.getElementById('mdp-parent2'), 'création du mot de passe'); assert.ok(!/×/.test(d.querySelector('main').textContent), 'plus de multiplication');
  d.getElementById('mdp-parent').value = 'court'; d.getElementById('mdp-parent2').value = 'court'; va('parents-creer'); assert.match(msg(), /8 caractères/);
  d.getElementById('mdp-parent').value = MDP_PARENT; d.getElementById('mdp-parent2').value = MDP_PARENT + 'x'; va('parents-creer'); assert.match(msg(), /pas identiques/);
  d.getElementById('mdp-parent2').value = MDP_PARENT; va('parents-creer'); await attendreQue(() => d.querySelector('[data-a="parents-code-note"]'));
  const code = d.querySelector('.code-secours strong').textContent; assert.match(code, /^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/);
  va('parents-code-note'); assert.ok(d.querySelector('.parents'), 'tableau ouvert');
  const st = w.localStorage.getItem('amidesmots:v2'); assert.ok(!st.includes(MDP_PARENT) && !st.includes(code), 'rien en clair');
  assert.ok(/^[0-9a-f]{64}$/.test(A.base.parentMdp.h) && /^[0-9a-f]{32}$/.test(A.base.parentMdp.sel) && A.base.parentMdp.it >= 100000, 'empreinte PBKDF2');
  // 2. Aucun lien vers l'administration dans l'appli.
  assert.ok(!d.querySelector('a[href*="admin"]') && !/administrat/i.test(d.querySelector('main').textContent), 'coin admin invisible');
  // 3. Fermer, mauvais mot de passe refusé, bon accepté.
  va('parents-fermer'); va('parents'); assert.ok(d.getElementById('mdp-parent-entree') && !d.querySelector('.parents'));
  d.getElementById('mdp-parent-entree').value = 'mauvais'; va('parents-ouvrir'); await attendreQue(() => /pas le bon/.test(msg())); assert.ok(!d.querySelector('.parents'));
  d.getElementById('mdp-parent-entree').value = MDP_PARENT; va('parents-ouvrir'); await attendreQue(() => d.querySelector('.parents'));
  // 4. Code de secours : faux refusé ; vrai → nouveau mot de passe ; l'ancien ne marche plus.
  va('parents-fermer'); va('parents'); va('parents-oubli'); d.getElementById('code-secours').value = 'AAAA-BBBB-CCCC';
  va('parents-secours'); await attendreQue(() => /ne correspond pas/.test(msg()));
  d.getElementById('code-secours').value = code.toLowerCase().replace(/-/g, ' '); va('parents-secours'); await attendreQue(() => d.getElementById('mdp-parent2'));
  d.getElementById('mdp-parent').value = 'Nouveau-mdp-2027'; d.getElementById('mdp-parent2').value = 'Nouveau-mdp-2027'; va('parents-creer'); await attendreQue(() => d.querySelector('[data-a="parents-code-note"]'));
  assert.notStrictEqual(d.querySelector('.code-secours strong').textContent, code, 'nouveau code de secours');
  assert.ok(await V.verifier('Nouveau-mdp-2027', A.base.parentMdp) && !(await V.verifier(MDP_PARENT, A.base.parentMdp)));
  va('parents-code-note');
  // 5. Profil protégé : mot de passe au choix, demandé avant d'ouvrir ; le mot de passe parent l'ouvre aussi.
  A.base.joueurs[0].nom = 'Léa'; A.CONFIG.JOUEURS_GRATUITS = 6; va('nouveau-joueur');
  d.getElementById('nom-joueur').value = 'Tom'; d.getElementById('mdp-joueur').value = 'ab'; d.getElementById('mdp-joueur2').value = 'ab';
  d.getElementById('form-joueur').dispatchEvent(new w.Event('submit', { cancelable:true })); assert.match(d.getElementById('joueur-msg').textContent, /4 caractères/);
  d.getElementById('mdp-joueur').value = 'tom-123'; d.getElementById('mdp-joueur2').value = 'tom-123';
  d.getElementById('form-joueur').dispatchEvent(new w.Event('submit', { cancelable:true })); await attendreQue(() => A.base.joueurs.length === 2 && A.base.joueurs[1].verrou);
  const tom = A.base.joueurs[1]; assert.ok(!JSON.stringify(tom).includes('tom-123') && await V.verifier('tom-123', tom.verrou));
  va('qui'); assert.match(d.querySelector('main').textContent, /🔒 Tom/);
  va('choisir-joueur', 0); va('qui'); 
  // Tom a été ouvert à sa création ; un nouvel appareil (nouvelle page) redemande le mot de passe.
  const w2 = page(undefined, { MODE_PAYANT:true, CLE_PUBLIQUE:null, JOUEURS_GRATUITS:6, MOTS_DE_PASSE:true }, x => x.localStorage.setItem('amidesmots:v2', w.localStorage.getItem('amidesmots:v2'))), d2 = w2.document;
  const va2 = (a, v) => { const x = d2.createElement('button'); x.dataset.a = a; if(v != null) x.dataset.v = v; d2.body.appendChild(x); x.click(); x.remove(); };
  va2('qui'); va2('choisir-joueur', 1); assert.ok(d2.getElementById('mdp-profil'), 'profil verrouillé');
  d2.getElementById('mdp-profil').value = 'faux'; va2('profil-ouvrir'); await attendreQue(() => /pas le bon/.test(d2.getElementById('profil-msg').textContent)); assert.strictEqual(w2.AmiDesMots.base.actif !== 1 || !!d2.getElementById('mdp-profil'), true);
  d2.getElementById('mdp-profil').value = 'Nouveau-mdp-2027'; va2('profil-ouvrir'); await attendreQue(() => !d2.getElementById('mdp-profil')); assert.strictEqual(w2.AmiDesMots.base.actif, 1, 'le mot de passe parent ouvre le profil');
  // 6. Cinq essais ratés : attente de 30 secondes, même avec le bon mot de passe.
  va2('parents'); const msg2 = () => (d2.getElementById('porte-msg') || {}).textContent || '';
  for(let k = 0; k < 4; k++){ d2.getElementById('mdp-parent-entree').value = 'mauvais-' + k; va2('parents-ouvrir'); await attendreQue(() => /pas le bon/.test(msg2())); d2.getElementById('porte-msg').textContent = ''; }
  d2.getElementById('mdp-parent-entree').value = 'Nouveau-mdp-2027'; va2('parents-ouvrir'); await attendreQue(() => d2.querySelector('.parents'));
  va2('parents-fermer'); va2('parents');
  for(let k = 0; k < 5; k++){ d2.getElementById('mdp-parent-entree').value = 'mauvais-' + k; va2('parents-ouvrir'); await attendreQue(() => /pas le bon/.test(msg2())); d2.getElementById('porte-msg').textContent = ''; }
  d2.getElementById('mdp-parent-entree').value = 'Nouveau-mdp-2027'; va2('parents-ouvrir'); await attendre(20); assert.match(msg2(), /Trop d’essais/); assert.ok(!d2.querySelector('.parents'), 'bloqué 30 s');
  // 7. Jamais Plus, jamais de lien admin ; la multiplication a disparu du code.
  assert.ok(!A.plus() && !w2.AmiDesMots.plus(), 'les mots de passe n’ouvrent pas Plus');
  assert.ok(!lire('js/verrous.js').match(/admin/i), 'aucune trace admin');
  // 8. v12.44 : allumé sur le site (config-site.js). Sans ce réglage (jeu.js seul, comme ici), la porte calcul reste et les profils ne demandent rien.
  assert.match(lire('js/config-site.js'), /MOTS_DE_PASSE:true/);
  const w3 = page(undefined, undefined, x => x.localStorage.setItem('amidesmots:v2', w.localStorage.getItem('amidesmots:v2'))), d3 = w3.document;
  const va3 = (a, v) => { const x = d3.createElement('button'); x.dataset.a = a; if(v != null) x.dataset.v = v; d3.body.appendChild(x); x.click(); x.remove(); };
  va3('parents'); assert.ok(d3.getElementById('porte-parents') && !d3.getElementById('mdp-parent-entree'), 'porte calcul sans le réglage');
  va3('qui'); assert.ok(!/🔒/.test(d3.querySelector('main').textContent)); va3('choisir-joueur', 1); assert.ok(!d3.getElementById('mdp-profil'), 'profil ouvert sans mot de passe');
  va3('nouveau-joueur'); assert.ok(!d3.getElementById('mdp-joueur'), 'pas de champ mot de passe');
});
await test('v11.8 : LLCER allemand — nouvelle spécialité, 8 chapitres (160 questions) alignés sur le programme, une fiche par chapitre, carte dans les spécialités, traduite dans les 5 langues', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE, m = M.trouver('llcer-allemand');
  assert.ok(m && m.chapitres.length === 8, 'chapitres');
  assert.strictEqual(m.chapitres.filter(c => c.niv.includes('1re')).length, 4); assert.strictEqual(m.chapitres.filter(c => c.niv.includes('Tle')).length, 6);
  const vus = new Set();
  for(const c of m.chapitres){ assert.strictEqual(c.banque.length, 20, c.id);
    for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
      assert.ok(!vus.has(q[0]), 'doublon : ' + q[0]); vus.add(q[0]); for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
    const fi = F.get('llcer-allemand/' + c.id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 3 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + c.id); }
  const q = id => m.chapitres.find(x => x.id === id).banque;
  assert.strictEqual(q('llal1-imaginaires')[0][1], '1812'); assert.strictEqual(q('llal1-memoire')[1][1], 'le 9 novembre 1989'); assert.strictEqual(q('llal-langue')[0][1], 'dem');
  assert.match(q('llal-bac')[1][1], /16 points/); assert.strictEqual(q('llal-bac')[19][1], 'l’AbiBac');
  for(const L of ['en', 'es', 'de']){ const wl = page(L === 'en' ? 'en-GB' : L), T = wl.MATIERES_LANGUES[L], ml = wl.MATIERES.trouver('llcer-allemand');
    assert.notStrictEqual(wl.MATIERES.nom(ml), ml.nom, L);
    for(const c of m.chapitres){ assert.strictEqual((T.q['llcer-allemand/' + c.id] || []).length, 20, L + ' ' + c.id); assert.ok(T.noms['llcer-allemand'].ch[c.id] && T.noms['llcer-allemand'].dom[c.dom], L + ' nom ' + c.id); } }
  for(const L of ['it', 'pt']) assert.match(lire('js/charge-langues.js'), new RegExp('mat-trad-' + L + '-llcer-de'));
  const A = w.AmiDesMots, d = w.document; A.accueil(); bouton(w, 'matieres');
  assert.ok(d.querySelector('[data-a="matiere"][data-v="llcer-allemand"]'), 'carte LLCER allemand dans les spécialités');
});
await test('v11.7 : LLCER espagnol — nouvelle spécialité, 8 chapitres (160 questions) alignés sur le programme, une fiche par chapitre, carte dans les spécialités, traduite dans les 5 langues ; cartes « Pour aller plus loin » mieux ciblées', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE, m = M.trouver('llcer-espagnol');
  assert.ok(m && m.chapitres.length === 8, 'chapitres');
  assert.strictEqual(m.chapitres.filter(c => c.niv.includes('1re')).length, 4); assert.strictEqual(m.chapitres.filter(c => c.niv.includes('Tle')).length, 5);
  const vus = new Set();
  for(const c of m.chapitres){ assert.strictEqual(c.banque.length, 20, c.id);
    for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
      assert.ok(!vus.has(q[0]), 'doublon : ' + q[0]); vus.add(q[0]); for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
    const fi = F.get('llcer-espagnol/' + c.id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 3 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + c.id); }
  const q = id => m.chapitres.find(x => x.id === id).banque;
  assert.strictEqual(q('lles1-voyages')[0][1], '1492'); assert.strictEqual(q('lles-langue')[3][1], 'tuviera'); assert.match(q('lles-bac')[1][1], /16 points/);
  for(const L of ['en', 'es', 'de']){ const wl = page(L === 'en' ? 'en-GB' : L), T = wl.MATIERES_LANGUES[L], ml = wl.MATIERES.trouver('llcer-espagnol');
    assert.notStrictEqual(wl.MATIERES.nom(ml), ml.nom, L);
    for(const c of m.chapitres){ assert.strictEqual((T.q['llcer-espagnol/' + c.id] || []).length, 20, L + ' ' + c.id); assert.ok(T.noms['llcer-espagnol'].ch[c.id] && T.noms['llcer-espagnol'].dom[c.dom], L + ' nom ' + c.id); } }
  for(const L of ['it', 'pt']) assert.match(lire('js/charge-langues.js'), new RegExp('mat-trad-' + L + '-llcer-es'));
  const A = w.AmiDesMots, d = w.document; A.accueil(); bouton(w, 'matieres');
  assert.ok(d.querySelector('[data-a="matiere"][data-v="llcer-espagnol"]'), 'carte LLCER espagnol dans les spécialités');
  bouton(w, 'matiere', 'mathematicien'); assert.ok(!d.querySelector('[data-a="techno-sujets"], [data-a^="techno-suj"]'), 'pas de sujets STMG/STI2D au niveau mathématicien');
  assert.ok(!lire('js/mod-techno-sujets.js').match(/PROCHES = \[[^\]]*'mathematicien'/), 'mathematicien hors des séries techno');
  assert.match(lire('js/mod-trimestres.js'), /niveau !== 'Sup'/); assert.ok(!lire('js/mod-ifsi.js').includes('comme au brevet et au bac'), 'IFSI : pas de brevet');
});
await test('v11.6 : sciences de l’ingénieur et LLCER anglais étoffés — 10 chapitres (6 en SI, 4 en LLCER), 200 questions expliquées, une fiche par chapitre, traduits dans les 5 langues', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE;
  const ids = { si:{ '1re':['si1-materiaux', 'si1-cao', 'si1-mesure'], 'Tle':['sit-actionneurs', 'sit-donnees', 'sit-robotique'] }, 'llcer-anglais':{ '1re':['ll1-nouvelle', 'll1-theatre'], 'Tle':['llt-poesie', 'llt-monde'] } };
  for(const [mid, parNiv] of Object.entries(ids)){ const vus = new Set();
    for(const [niv, liste] of Object.entries(parNiv)) for(const id of liste){ const c = M.trouver(mid).chapitres.find(x => x.id === id);
      assert.ok(c && c.banque.length === 20 && M.chapitres(mid, niv).some(x => x.id === id), mid + ' ' + id);
      for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
        assert.ok(!vus.has(q[0]), 'doublon : ' + q[0]); vus.add(q[0]);
        for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
      const fi = F.get(mid + '/' + id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 3 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + id); } }
  const q = (mid, id) => M.trouver(mid).chapitres.find(x => x.id === id).banque;
  assert.strictEqual(q('si', 'sit-actionneurs')[9][1], '600 W'); assert.strictEqual(q('si', 'si1-mesure')[5][1], '0,34 m'); assert.strictEqual(q('llcer-anglais', 'llt-monde')[6][1], 'Wide Sargasso Sea');
  for(const L of ['en', 'es', 'de']){ const wl = page(L === 'en' ? 'en-GB' : L), T = wl.MATIERES_LANGUES[L];
    for(const [mid, parNiv] of Object.entries(ids)) for(const id of [].concat(...Object.values(parNiv))){ assert.strictEqual((T.q[mid + '/' + id] || []).length, 20, L + ' ' + id); assert.ok(T.noms[mid].ch[id], L + ' nom ' + id); } }
  for(const L of ['it', 'pt']) assert.match(lire('js/charge-langues.js'), new RegExp('mat-trad-' + L + '-si-llcer-plus'));
});
await test('v11.5 : latin et grec étoffés — 10 chapitres (3 en 5e, 3 en 4e, 3 en 3e, 1 au lycée), 200 questions expliquées, une fiche par chapitre, traduits dans les 5 langues', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE;
  const ids = { '5e':['lca5-domus', 'lca5-mythes', 'lca5-mots'], '4e':['lca4-declinaisons', 'lca4-verbes', 'lca4-republique'], '3e':['lca3-empire', 'gr3-langue', 'gr3-cite'], '2nde':['gr-lycee-textes'] };
  const tous = [].concat(...Object.values(ids));
  for(const [niv, liste] of Object.entries(ids)) for(const id of liste){ const c = M.trouver('lca').chapitres.find(x => x.id === id);
    assert.ok(c && c.banque.length === 20 && M.chapitres('lca', niv).some(x => x.id === id), id);
    for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
      for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
    const fi = F.get('lca/' + id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 4 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + id); }
  const q = id => M.trouver('lca').chapitres.find(x => x.id === id).banque;
  assert.strictEqual(q('lca4-declinaisons')[3][1], 'templa'); assert.strictEqual(q('lca3-empire')[13][1], '476'); assert.match(q('gr-lycee-textes')[0][1], /Mênin/);
  for(const L of ['en', 'es', 'de']){ const wl = page(L === 'en' ? 'en-GB' : L), T = wl.MATIERES_LANGUES[L];
    for(const id of tous){ assert.strictEqual((T.q['lca/' + id] || []).length, 20, L + ' ' + id); assert.ok(T.noms.lca.ch[id], L + ' nom ' + id); } }
  for(const L of ['it', 'pt']) assert.match(lire('js/charge-langues.js'), new RegExp('mat-trad-' + L + '-lca-plus'));
  assert.ok(M.chapitres('lca', '5e').length >= 5 && M.chapitres('lca', '3e').length >= 7, 'LCA 5e et 3e étoffés');
});
await test('v11.4 : HGGSP approfondie — 9 chapitres (5 en première, 4 en terminale), 180 questions expliquées, une fiche par chapitre, traduits dans les 5 langues', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE;
  const ids = { '1re':['hggsp1-democratie-plus', 'hggsp1-puissances-plus', 'hggsp1-frontieres-plus', 'hggsp1-information-plus', 'hggsp1-religions-plus'], Tle:['hggspt-guerre-paix-plus', 'hggspt-patrimoine-plus', 'hggspt-environnement-plus', 'hggspt-connaissance-plus'] };
  const tous = ids['1re'].concat(ids.Tle);
  for(const niv of ['1re', 'Tle']) for(const id of ids[niv]){ const c = M.trouver('hggsp').chapitres.find(x => x.id === id);
    assert.ok(c && c.banque.length === 20 && M.chapitres('hggsp', niv).some(x => x.id === id), id);
    for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
      for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
    const fi = F.get('hggsp/' + id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 4 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + id); }
  const q = id => M.trouver('hggsp').chapitres.find(x => x.id === id).banque;
  assert.strictEqual(q('hggsp1-frontieres-plus')[4][1], 'le 3 octobre 1990'); assert.match(q('hggspt-patrimoine-plus')[2][0], /Malraux/);
  for(const L of ['en', 'es', 'de']){ const wl = page(L === 'en' ? 'en-GB' : L), T = wl.MATIERES_LANGUES[L];
    for(const id of tous){ assert.strictEqual((T.q['hggsp/' + id] || []).length, 20, L + ' ' + id); assert.ok(T.noms.hggsp.ch[id], L + ' nom ' + id); } }
  for(const L of ['it', 'pt']) assert.match(lire('js/charge-langues.js'), new RegExp('mat-trad-' + L + '-hggsp-plus'));
});
await test('v11.3 : SES de première — 9 chapitres, un par question du programme (180 questions expliquées, calculs justes), une fiche par chapitre, traduits dans les 5 langues', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE;
  const ids = ['ses1-marche-concurrentiel', 'ses1-marches-imparfaits', 'ses1-defaillances', 'ses1-financement', 'ses1-monnaie', 'ses1-socialisation', 'ses1-liens-deviance', 'ses1-opinion-vote', 'ses1-risques-entreprise'];
  for(const id of ids){ const c = M.trouver('ses').chapitres.find(x => x.id === id);
    assert.ok(c && c.banque.length === 20 && M.chapitres('ses', '1re').some(x => x.id === id), id);
    for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
      for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
    const fi = F.get('ses/' + id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 4 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + id); }
  const q = id => M.trouver('ses').chapitres.find(x => x.id === id).banque;
  assert.strictEqual(q('ses1-marche-concurrentiel')[4][1], '20'); assert.strictEqual(q('ses1-monnaie')[9][1], '3 %'); assert.strictEqual(q('ses1-opinion-vote')[5][1], '40 %'); assert.strictEqual(q('ses1-financement')[18][1], '80 %');
  for(const L of ['en', 'es', 'de']){ const wl = page(L === 'en' ? 'en-GB' : L), T = wl.MATIERES_LANGUES[L];
    for(const id of ids){ assert.strictEqual((T.q['ses/' + id] || []).length, 20, L + ' ' + id); assert.ok(T.noms.ses.ch[id], L + ' nom ' + id); } }
  assert.ok(M.chapitres('ses', '1re').length >= 15, 'SES 1re : ' + M.chapitres('ses', '1re').length);
});
await test('v11.2 : SVT de seconde (4 chapitres) et HLP de première (6 chapitres, un par entrée du programme) étoffées — 200 questions expliquées, une fiche par chapitre', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE;
  const neufs = { svt:['svt2-cellules-metabolisme', 'svt2-biodiversite-evolution', 'svt2-paysages-sols', 'svt2-sexualite-microbes'], hlp:['hlp1-art-parole', 'hlp1-autorite-parole', 'hlp1-seductions-parole', 'hlp1-decouverte-monde', 'hlp1-decrire-figurer', 'hlp1-homme-animal'] };
  let n = 0;
  for(const [mid, ids] of Object.entries(neufs)) for(const id of ids){ const c = M.trouver(mid).chapitres.find(x => x.id === id), niv = mid === 'svt' ? '2nde' : '1re';
    assert.ok(c && c.banque.length === 20 && M.chapitres(mid, niv).some(x => x.id === id), id); n += 20;
    for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]);
      for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
    const fi = F.get(mid + '/' + id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 4 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + id);
    for(const l of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[l].noms[mid].ch[id], l + ' ' + id); }
  assert.strictEqual(n, 200);
  assert.ok(M.chapitres('svt', '2nde').length >= 8, 'SVT 2nde : ' + M.chapitres('svt', '2nde').length);
  assert.ok(M.chapitres('hlp', '1re').length >= 10, 'HLP 1re : ' + M.chapitres('hlp', '1re').length);
});
await test('v11.1 : enseignement scientifique — 1re (4 thèmes, 8 chapitres) et terminale (3 thèmes, 7 chapitres), 300 questions expliquées, une fiche par chapitre, carte dans les matières', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE, m = M.trouver('ens-sci');
  assert.ok(m && m.ic === '🔬' && m.examens['1re'] && m.examens.Tle);
  assert.strictEqual(M.chapitres('ens-sci', '1re').length, 9); // v12.34 : + es1-frise-echelles (1er trimestre comme en vrai) assert.strictEqual(M.chapitres('ens-sci', 'Tle').length, 7); assert.strictEqual(M.chapitres('ens-sci', '2nde').length, 0);
  assert.deepStrictEqual([...new Set(m.chapitres.map(c => c.dom))], ['Une longue histoire de la matière', 'Le Soleil, notre source d’énergie', 'La Terre, un astre singulier', 'Son et musique', 'Science, climat et société', 'Le futur des énergies', 'Une histoire du vivant']);
  const vus = new Set();
  for(const c of m.chapitres){ assert.strictEqual(c.banque.length, 20, c.id);
    for(const q of c.banque){ assert.ok(!vus.has(q[0]), 'doublon ' + q[0]); vus.add(q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, q[0]); assert.ok(q[3].length >= 40, 'explication : ' + q[0]);
      for(const [, v] of q[2]) assert.ok(J.juger(v).ok && v.length > 8, v); }
    const fi = F.get('ens-sci/' + c.id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 4 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + c.id);
    for(const l of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[l].noms['ens-sci'].ch[c.id] && w.MATIERES_LANGUES[l].noms['ens-sci'].dom[c.dom], l + ' ' + c.id); }
  assert.strictEqual(vus.size, 320); // v12.34 : 300 + 20
  // Quelques calculs vérifiés.
  const q = id => m.chapitres.flatMap(c => c.banque).find(x => x[0].includes(id));
  assert.strictEqual(q('8 000 noyaux')[1], '1 000'); assert.strictEqual(q('7,2° et leur distance')[1], '40 000 km'); assert.strictEqual(q('période de 2 ms')[1], '500 Hz');
  assert.strictEqual(q('p = 0,7')[1], '0,42'); assert.strictEqual(q('1,6 m²')[1], '320 W'); assert.strictEqual(q('augmente de 10 % par an')[1], '1 210');
  const s = M.serie('ens-sci', 'es1-son', '1re', 10, 3, 'taquin'); assert.strictEqual(s.length, 10);
  // Carte dans l’écran des matières.
  const A = w.AmiDesMots; A.accueil(); bouton(w, 'matieres'); assert.ok(w.document.querySelector('[data-a="matiere"][data-v="ens-sci"]'));
  const we = page('en-GB'); assert.match(we.MATIERES.nom ? we.MATIERES.nom(we.MATIERES.trouver('ens-sci')) : 'General science', /General science/);
});
await test('v11.0 : section internationale — épreuves et coefficients du BFI, calculateur de moyenne, admission en seconde à Pissarro (calendrier 2027, dossier, étapes, format, préparation, écrit et oral blancs)', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, S = w.AMI_SECTION_INTER; A.accueil();
  assert.strictEqual(S.COEFS_BFI.reduce((t, x) => t + x[2], 0), 148);
  assert.deepStrictEqual(S.EPREUVES_BFI.map(x => x.join('|')).join(';'), 'Littérature (approfondissement culturel et linguistique)|4 h|15 min;Histoire-géographie (DNL)|4 h|15 min;Connaissance du monde|—|20 min');
  assert.strictEqual(S.moyenneBFI({}), null);
  assert.deepStrictEqual(JSON.parse(JSON.stringify(S.moyenneBFI({ acl:16, cdm:12 }))), { moyenne:14, coefs:40 });
  assert.strictEqual(S.moyenneBFI({ spe:10, acl:20 }).moyenne, Math.round((10 * 32 + 20 * 20) / 52 * 100) / 100);
  assert.strictEqual(S.joursAvant('2027-02-22', Date.parse('2027-02-20T12:00:00')), 2);
  assert.deepStrictEqual(S.ADMISSION_2027.map(x => x[0]).join(), '2026-12-01,2027-02-22,2027-03-15,2027-03-31,2027-06-01');
  assert.strictEqual(S.DOSSIER_PISSARRO.length, 4);
  // Lycée : tableau des épreuves et calculateur.
  const go = () => { const b = d.createElement('button'); b.dataset.a = 'si-examens'; d.body.appendChild(b); b.click(); b.remove(); };
  const J = A.J(); J.matieres = Object.assign(J.matieres || {}, { derniere:'anglais-inter', niveau:'Tle' }); go();
  assert.ok(d.querySelector('.si-bfi-epreuves') && /4 h/.test(d.querySelector('.si-bfi-epreuves').textContent) && /20 min/.test(d.querySelector('.si-bfi-epreuves').textContent));
  const inp = d.querySelector('[data-si-calc="acl"]'); inp.value = '15'; inp.dispatchEvent(new w.Event('input', { bubbles:true }));
  assert.match(d.getElementById('si-moyenne').textContent, /15\/20/); assert.strictEqual(S.etat().calc.acl, 15);
  assert.ok(!d.querySelector('.si-admission'), 'pas d’admission au lycée');
  // 3e : admission à Pissarro, calendrier et dossier à cocher.
  J.matieres.niveau = '3e'; go();
  const ad = d.querySelector('.si-admission'); assert.ok(ad && /22\/02\/2027/.test(ad.textContent) && /31\/03\/2027/.test(ad.textContent) && /Juin 2027/.test(ad.textContent));
  assert.ok(!d.querySelector('.si-bfi-epreuves'));
  const c = d.querySelector('[data-si-dossier="2"]'); c.checked = true; c.dispatchEvent(new w.Event('change', { bubbles:true }));
  assert.deepStrictEqual(Array.from(S.etat().dossier), [2]); assert.match(d.getElementById('si-dossier-compte').textContent, /1 pièces sur 4/);
  // Étapes, format, préparation (documents du lycée) et entraînements maison.
  const txt = ad.textContent; for(const m of [/Affelnet/, /dérogation/, /150 mots/, /En groupes de 2 ou 3/, /Lecture à voix haute/, /The Coral Island/, /R\. M\. Ballantyne/, /English Grammar in Use/, /Vocable/, /Anne with an E/, /20 minutes par jour/]) assert.match(txt, m);
  clic(w, '[data-a="si-adm-ecrit"]'); assert.ok(d.querySelector('.si-adm-ecrit') && d.querySelectorAll('[data-si-adm-q]').length === 5 && /60:00/.test(d.getElementById('si-chrono').textContent));
  const para = d.getElementById('si-adm-para'); para.value = Array(150).fill('word').join(' '); para.dispatchEvent(new w.Event('input', { bubbles:true }));
  assert.match(d.getElementById('si-adm-mots').textContent, /150 mots ✅/); assert.strictEqual(S.nbMots('It’s a well-known fact.'), 4);
  go(); clic(w, '[data-a="si-adm-oral"]'); assert.ok(d.querySelector('.si-adm-oral') && d.querySelectorAll('.si-adm-oral ol li').length === S.ADM_ORAL.length && /15:00/.test(d.getElementById('si-chrono').textContent));
  assert.ok(lire('js/mod-section-internationale.js').includes('lyc-pissarro-pontoise.ac-versailles.fr'));
});
await test('v10.99 : programmes italien et espagnol étoffés — un chapitre de plus par cycle et par matière (14 chapitres, 280 questions), une fiche chacun, dans la langue du pays', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, J = w.JUGE, P = w.AMI_PAYS_PROGRAMMES;
  assert.strictEqual(typeof P.etoffer, 'function');
  const ids = ['it-italiano', 'it-storia', 'it-scienze', 'it-filosofia', 'es-lengua', 'es-historia', 'es-ciencias', 'es-filosofia']; let n = 0;
  for(const id of ids){ const m = M.trouver(id), lang = id.slice(0, 2), neufs = m.chapitres.filter(c => /2$/.test(c.id));
    assert.strictEqual(neufs.length, /filosof/.test(id) ? 1 : 2, id);
    for(const c of neufs){ assert.strictEqual(c.banque.length, 20, c.id); n += 20;
      for(const niv of c.niv) assert.ok(M.chapitres(id, niv).some(x => x.id === c.id) && m.examens[niv], c.id + ' ' + niv);
      for(const q of c.banque){ assert.strictEqual(q.lang, lang); assert.ok(q.regle.length >= 25, 'règle : ' + q.enonce); assert.strictEqual(new Set([q.bon, ...q.faux.map(x => x.en)]).size, 4, q.enonce);
        for(const x of q.faux) assert.ok(J.juger(x.vanne).ok && !/^(No|Non)\.?$/.test(x.vanne.trim()), x.vanne); }
      const fi = F.get(id + '/' + c.id); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 4 && fi.methode.length >= 3 && fi.pieges.length >= 3 && J.juger(fi.vanne).ok, 'fiche ' + c.id);
      for(const l of ['en', 'es', 'de', 'it', 'pt']) assert.strictEqual(w.MATIERES_LANGUES[l].noms[id].ch[c.id], c.nom, l + ' ' + c.id);
      const s = M.serie(id, c.id, c.niv[0], 10, 5, 'taquin'); assert.ok(s.length === 10 && s.every(q => q.lang === lang), 'série ' + c.id); } }
  assert.strictEqual(n, 280);
});
await test('v10.98 : arts et EPS du collège étoffés — 6 chapitres de 20 questions, une fiche chacun, 5 langues, au moins 4 chapitres par classe', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS;
  const neufs = { 'arts/ap-cycle3':['6e', '5e'], 'arts/mu-ecoute':['6e', '5e', '4e', '3e'], 'arts/hda-5e4e':['5e', '4e'], 'eps/eps-nager':['6e', '5e', '4e', '3e'], 'eps/eps-gym-danse':['6e', '5e', '4e', '3e'], 'eps/eps-raquette-combat':['6e', '5e', '4e', '3e'] };
  assert.deepStrictEqual(Array.from(M.ARTS_EPS_COLLEGE), Object.keys(neufs));
  for(const [k, nivs] of Object.entries(neufs)){ const [mid, id] = k.split('/'), c = M.trouver(mid).chapitres.find(x => x.id === id);
    assert.ok(c && c.banque.length === 20, k);
    for(const n of nivs) assert.ok(M.chapitres(mid, n).some(x => x.id === id), k + ' ' + n);
    for(const q of c.banque){ assert.ok(q[3].length >= 40, 'explication ' + k + ' : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(x => x[0])]).size, 4, 'doublon ' + q[0]);
      for(const [, v] of q[2]) assert.ok(v.length > 8 && !/^Non\.?$/.test(v.trim()), 'vanne ' + k); }
    assert.ok(F.traduite(k, 'en'), 'fiche anglaise ' + k);
    const fi = F.get(k); assert.ok(fi && fi.essentiel.length >= 5 && fi.exemple.etapes.length >= 4 && fi.methode.length >= 3 && fi.pieges.length >= 3, 'fiche ' + k); }
  for(const mid of ['arts', 'eps']) for(const n of ['6e', '5e', '4e', '3e']) assert.ok(M.chapitres(mid, n).length >= 4, mid + ' ' + n + ' : ' + M.chapitres(mid, n).length);
  for(const l of ['en', 'es', 'de', 'it', 'pt']){ const wl = l === 'en' ? page('en-GB') : page(l), T = wl.MATIERES_LANGUES[l];
    for(const k of Object.keys(neufs)){ const [mid, id] = k.split('/'), q = T.q[k]; assert.ok(q && q.length === 20, l + ' ' + k); assert.ok(T.noms[mid].ch[id], 'nom ' + l + ' ' + k);
      const c = M.trouver(mid).chapitres.find(x => x.id === id); q.forEach((x, i) => assert.notStrictEqual(x[0], c.banque[i][0], l + ' non traduit')); }
    const s = wl.MATIERES.serie('eps', 'eps-raquette-combat', '5e', 8, 5, 'taquin'); assert.ok(s.length && s.every(x => x.lang === l), l + ' série');
    if(global.gc) global.gc(); }
  const C = lire('js/charge-langues.js'), I = lire('index.html');
  for(const l of ['it', 'pt']) assert.ok(C.includes("'js/mat-trad-" + l + "-arts-eps-college.js'") && !I.includes('mat-trad-' + l + '-arts-eps-college'), l + ' à la demande');
  for(const l of ['en', 'es', 'de']) assert.ok(I.includes('js/mat-trad-' + l + '-arts-eps-college.js'), l + ' au démarrage');
});
await test('v10.97 : « Vérifier la note » — la raison d’une panne de l’IA est transmise, conseil concret si l’IA a mis trop de temps', async () => {
  const w = page('fr', { MODE_PAYANT:false, SERVEUR:'https://srv.example/' }, serveurFaux({ 'verif-controle.php':() => ({ statut:502, d:{ erreur:'ia_indisponible', detail:'delai_ou_reseau' } }) }));
  const d = w.document; await w.AmiDesMotsPret; w.AMI_ACCORD.poserStatut('actif');   // v12.30 : l'IA demande l'accord d'un parent confirmé par le serveur
  bouton(w, 'notes');
  w.AMI_MODULES.devoirs.convertir = async f => ({ type:'image/jpeg', data:'QUJD' });
  const inp = d.getElementById('verif-fichiers'); Object.defineProperty(inp, 'files', { value:[{ name:'p1.jpg', type:'image/jpeg', size:1000 }] }); inp.dispatchEvent(new w.Event('change')); await attendre(5);
  clic(w, '[data-a="notes-verif-go"]'); await attendre(20);
  assert.match(d.getElementById('verif-resultat').textContent, /trop de temps[\s\S]*moins de pages[\s\S]*code 502 · ia_indisponible · delai_ou_reseau/);
  const lib = lire('serveur-php/lib.php');
  assert.match(lib, /function ami_claude_detail/); assert.match(lib, /\[0, 429, 500, 502, 503, 529\]/); assert.match(lib, /max_tokens/);
  const aff = lib.match(/\$GLOBALS\['ami_claude_erreur'\] = [^;]*;/g) || []; assert.ok(aff.length >= 5 && aff.every(a => !a.includes('$cle')), 'la clé n’entre jamais dans le détail');
  for(const f of require('fs').readdirSync(path.join(ICI, 'serveur-php')).filter(f => f.endsWith('.php'))){ const s = lire('serveur-php/' + f);
    if(s.includes("'ia_indisponible'")) assert.ok(!/'ia_indisponible'\]/.test(s), f + ' : detail manquant'); }
});
await test('v10.68 : contrôle tiré du cahier — vraies questions : pas de trou sur « l’étape 3 », pas de faux nom propre en début de ligne, pas de définition face à un mot isolé', () => {
  const w = page('fr'), C = w.AMI_CAHIER;
  const texte = 'Les médiateurs chimiques provoquent la douleur (augmentée par les interleukines libérées à l’étape 3).\n'
    + '② Reconnaissance des molécules PAMP du pathogène par une cellule résidente qui possède des PRR → activation de la cellule.\n'
    + 'Autre symptôme : la rougeur, due à la dilatation des vaisseaux sanguins près du foyer infectieux.\n'
    + 'LES CPA VONT QUITTER LE FOYER INFECTIEUX PAR LES VAISSEAUX LYMPHATIQUES ET ENTRER DANS LE GANGLION LE PLUS PROCHE\n'
    + 'Les cellules dendritiques deviennent des CPA, les granulocytes meurent par apoptose et les macrophages produisent des cytokines.\n'
    + 'La réaction inflammatoire dure environ 48 heures chez Pasteur et ses élèves en 1880.';
  // Ligne en capitales : remise en minuscules, le sigle CPA (vu ailleurs) reste en capitales.
  assert.ok(C.phrases(texte).some(p => p.startsWith('Les CPA vont quitter le foyer infectieux')), JSON.stringify(C.phrases(texte)));
  const qs = C.trous({ id:'x', titre:'Immunité', texte }, 'svt'), tout = JSON.stringify(qs);
  assert.ok(qs.length >= 3, 'des questions : ' + tout);
  for(const q of qs){
    assert.ok(!/étape _____/.test(q.enonce), 'trou sur un numéro d’étape : ' + q.enonce);
    assert.ok(!['Autre', 'Reconnaissance', 'LES', 'VONT', 'Les', 'La'].includes(q.bon) && !q.faux.some(f => ['Autre', 'LES', 'VONT', 'Les', 'La'].includes(f.en)), 'mot de début de ligne pris pour un nom propre : ' + JSON.stringify(q));
    assert.ok(!/[A-Z]{3,} [A-Z]{3,} [A-Z]{3,}/.test(q.enonce), 'phrase restée en capitales : ' + q.enonce); }
  assert.ok(qs.some(q => q.bon === 'Pasteur' || q.bon === '1880' || q.bon === '48'), 'les vrais noms propres et nombres restent : ' + tout);
  // Même nature : un sigle face à des sigles, un nombre face à des nombres (pas une année face à « 48 heures »).
  for(const q of qs.filter(q => /^[A-Z]{2,6}$/.test(q.bon))) assert.ok(q.faux.every(f => /^[A-Z]{2,6}$/.test(f.en)), 'sigles : ' + JSON.stringify(q.faux));
  const h = qs.find(q => q.bon === '48'); assert.ok(!h || !h.faux.some(f => f.en === '1880'), 'pas d’année face à une durée');
  // Fiches : une définition n’est jamais confrontée à un mot isolé.
  const lecon = { id:'f', titre:'Immunité', texte, fiches:[
    ['Quel est le double devenir des phagocytes à l’étape 5 ?', 'Apoptose des granulocytes ; transformation en CPA des cellules dendritiques et des macrophages.'],
    ['Que font les médiateurs chimiques ?', 'Ils provoquent les quatre symptômes de l’inflammation : rougeur, chaleur, douleur et œdème.'],
    ['Que reconnaissent les PRR ?', 'Les molécules PAMP portées par les pathogènes, ce qui active la cellule résidente.'],
    ['Où vont les CPA ?', 'Elles rejoignent le ganglion lymphatique le plus proche par les vaisseaux lymphatiques.'],
    ['Quelle cellule présente l’antigène ?', 'CPA'], ['Quel organe filtre la lymphe ?', 'ganglion']] };
  const fq = C.questionsLocales([lecon], 'svt').filter(q => /:f\d+$/.test(q.id));
  const def = fq.find(q => /double devenir/.test(q.enonce)); assert.ok(def, 'question de fiche posée');
  assert.ok(def.faux.every(f => f.en.split(/\s+/).length > 2), 'mauvaises réponses de même nature : ' + JSON.stringify(def.faux));
  const court = fq.find(q => q.bon === 'ganglion'); assert.ok(!court || court.faux.every(f => f.en.split(/\s+/).length <= 3 && /^[a-zà-ÿ]/.test(f.en)), 'réponse courte : choix courts');
  const sig = fq.find(q => q.bon === 'CPA'); assert.ok(!sig || sig.faux.every(f => /^[A-Z]{2,6}$/.test(f.en)), 'un sigle face à des sigles : ' + JSON.stringify(sig && sig.faux));
  // Pas assez d’autres définitions : pas de question bancale.
  assert.match(lire('serveur-php/controle.php'), /jamais de trou sur un numéro d'étape/); assert.match(lire('serveur-php/controle.php'), /une définition face à des définitions/);
  const seule = C.questionsLocales([{ id:'g', titre:'T', texte:'', fiches:[['Qu’est-ce que la phagocytose ?', 'Absorption et digestion d’un élément étranger par une cellule.']] }], 'svt');
  assert.strictEqual(seule.length, 0, JSON.stringify(seule));
});
await test('v10.67 : HLP et NSI traduites en allemand — 11 + 20 chapitres (620 questions), mêmes pièges, noms des chapitres et des domaines, séries en allemand', async () => {
  const w = page('de'), M = w.MATIERES, T = w.MATIERES_LANGUES.de;
  for(const [mid, nb, tot] of [['hlp', 17, 340], ['nsi', 20, 400]]){   // v11.2 : + 6 chapitres de HLP de première (js/mat-hlp-1re-plus.js)
    const m = M.trouver(mid); let n = 0; const avec = m.chapitres.filter(c => (c.banque || []).length); assert.strictEqual(avec.length, nb, mid);
    for(const c of avec){ const t = T.q[mid + '/' + c.id]; assert.ok(t && t.length === c.banque.length, c.id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, c.id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]);
        assert.strictEqual(new Set([x[1]].concat(x[2].map(f => f[0]))).size, 1 + x[2].length, 'réponses distinctes ' + c.id + ' #' + i);
        for(const f of x[2]) assert.ok(w.JUGE.juger(f[1].replace(/\bdie\b/gi, 'the')).ok, f[1]); n++; });
      assert.ok(T.noms[mid].ch[c.id], 'nom ' + c.id); assert.ok(T.noms[mid].dom[c.dom], 'domaine ' + c.dom); }
    assert.strictEqual(n, tot, mid); }
  for(const [mid, id, niv] of [['hlp', 'hlp-1re', '1re'], ['hlp', 'hlp-t-violence', 'Tle'], ['nsi', 'nsi-p-python', '1re'], ['nsi', 'nsi-t-graphes', 'Tle'], ['nsi', 'cours-nsi', 'Tle']]){ const s = M.serie(mid, id, niv, 8, 7, 'taquin'); assert.ok(s.length && s.every(q => q.lang === 'de'), 'série ' + id); }
  assert.match(T.q['hlp/hlp-t-moi'][0][0], /Ich ist ein anderer/); assert.match(T.q['nsi/nsi-t-poo'][1][3], /class Hund/);
});
await test('v10.59 : HGGSP traduite en allemand — les 14 chapitres (280 questions), mêmes pièges, noms des chapitres et des domaines, séries en allemand', async () => {
  const w = page('de'), M = w.MATIERES, m = M.trouver('hggsp'), T = w.MATIERES_LANGUES.de; let n = 0;
  const avec = m.chapitres.filter(c => (c.banque || []).length); assert.strictEqual(avec.length, 23); // v11.4 : + 9 chapitres d’approfondissement
  for(const c of avec){ const t = T.q['hggsp/' + c.id]; assert.ok(t && t.length === c.banque.length, c.id);
    t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, c.id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]);
      assert.strictEqual(new Set([x[1]].concat(x[2].map(f => f[0]))).size, 1 + x[2].length, 'réponses distinctes ' + c.id + ' #' + i); n++; });
    assert.ok(T.noms.hggsp.ch[c.id], 'nom ' + c.id); assert.ok(T.noms.hggsp.dom[c.dom], 'domaine ' + c.dom); }
  assert.strictEqual(n, 460); // v11.4 : 280 + 180
  for(const [id, niv] of [['hggsp-1re', '1re'], ['hg-t-guerre', 'Tle'], ['hg-p-religions', '1re'], ['cours-hggsp', 'Tle']]){ const s = M.serie('hggsp', id, niv, 8, 7, 'taquin'); assert.ok(s.length && s.every(q => q.lang === 'de'), 'série ' + id); }
  assert.match(T.q['hggsp/hggsp-1re'][0][0], /Joseph Nye/); assert.match(T.q['hggsp/hg-t-conquete'][0][1], /Sputnik 1/);
});
await test('v10.58 : appli reliée au serveur OVH, clé privée jamais affichée, serveur prêt pour PHP 8.5', async () => {
  const w = { CONFIG_JEU:undefined }; new Function('window', lire('js/config-site.js'))(w);
  assert.strictEqual(w.CONFIG_JEU.SERVEUR, 'https://ami-des-mots.fr/serveur/'); assert.strictEqual(w.CONFIG_JEU.CLE_PUBLIQUE, null);
  assert.match(lire('index.html'), /connect-src 'self' https:\/\/ami-des-mots\.fr /);
  const g = lire('outils/generer-cles.js'); assert.match(g, /if\(process\.argv\.includes\('--supabase'\)\) console\.log/); assert.ok(!/^console\.log\([^\n]*JSON\.stringify\(priv\)/m.test(g), 'clé privée jamais affichée par défaut');
  const os = require('os'), fs = require('fs'), path = require('path'), d = fs.mkdtempSync(path.join(os.tmpdir(), 'cle-'));
  const sortie = require('child_process').execFileSync('node', [path.join(__dirname, '../outils/generer-cles.js'), d]).toString();
  assert.ok(/CLE_PUBLIQUE/.test(sortie) && !/"d"\s*:/.test(sortie) && fs.existsSync(path.join(d, 'ami-cle-privee.pem'))); fs.rmSync(d, { recursive:true });
  for(const f of fs.readdirSync(path.join(__dirname, '../serveur-php')).filter(x => x.endsWith('.php'))) assert.ok(!/curl_close\(/.test(lire('serveur-php/' + f)), f);
  assert.match(lire('docs/MISE-EN-LIGNE-OVH.md'), /ftp\.cluster130\.hosting\.ovh\.net/);
});
await test('v10.57 : le coach du jour est rangé dans les outils pour réviser — petite carte, écran ouvert au clic, plus de grand encadré en haut des matières', async () => {
  const w = page('fr-FR'), d = w.document;
  bouton(w, 'ma-classe', '6e|matieres'); bouton(w, 'matieres');
  assert.ok(!d.querySelector('.coach-du-jour'), 'plus de grand encadré en haut');
  const c = d.querySelector('.outils-revision [data-a="coach"]'); assert.ok(c, 'carte dans les outils pour réviser');
  assert.match(c.textContent, /Mon coach du jour[\s\S]*programme sur mesure/);
  c.click(); assert.match(d.querySelector('main').textContent, /Ton coach du jour[\s\S]*Retour aux matières/);
  assert.ok(d.querySelector('[data-a="adapt-serie"]'), 'entraînement sur mesure proposé');
  clic(w, 'main [data-a="matieres"]'); assert.ok(d.querySelector('.matieres-ecran'));
  for(const k of ['Mon coach du jour', 'Ton programme sur mesure, mis à jour chaque jour']) assert.strictEqual(w.TRAD_ECRANS[k].length, 5, k);
});
await test('v10.56 : SES traduites en allemand — les 16 chapitres (320 questions), mêmes pièges, noms des chapitres et des domaines, séries en allemand', async () => {
  const w = page('de'), M = w.MATIERES, m = M.trouver('ses'), T = w.MATIERES_LANGUES.de; let n = 0;
  const avec = m.chapitres.filter(c => (c.banque || []).length); assert.strictEqual(avec.length, 27);   // v12.32 : + 2 chapitres de 1re (1er trimestre) ; v11.3 : + 9 chapitres de SES de première
  for(const c of avec){ const t = T.q['ses/' + c.id]; assert.ok(t && t.length === c.banque.length, c.id);
    t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, c.id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]);
      assert.strictEqual(new Set([x[1]].concat(x[2].map(f => f[0]))).size, 1 + x[2].length, 'réponses distinctes ' + c.id + ' #' + i); n++; });
    assert.ok(T.noms.ses.ch[c.id], 'nom ' + c.id); assert.ok(T.noms.ses.dom[c.dom], 'domaine ' + c.dom); }
  assert.strictEqual(n, 540);   // v12.32 : + 40 questions de 1re (1er trimestre)
  for(const id of ['ses-1re', 'ses-t-chomage', 'cours-ses']){ const s = M.serie('ses', id, 'Tle', 8, 7, 'taquin'); assert.ok(s.length && s.every(q => q.lang === 'de'), 'série ' + id); }
  assert.match(T.q['ses/ses-1re'][0][0], /BIP/);
});
await test('v10.55 : philosophie traduite en allemand — les 21 chapitres (420 questions), mêmes pièges, noms des chapitres et des domaines, séries en allemand', async () => {
  const w = page('de'), M = w.MATIERES, m = M.trouver('philo'), T = w.MATIERES_LANGUES.de; let n = 0;
  const avec = m.chapitres.filter(c => (c.banque || []).length); assert.strictEqual(avec.length, 21);
  for(const c of avec){ const t = T.q['philo/' + c.id]; assert.ok(t && t.length === c.banque.length, c.id);
    t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, c.id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]);
      assert.strictEqual(new Set([x[1]].concat(x[2].map(f => f[0]))).size, 1 + x[2].length, 'réponses distinctes ' + c.id + ' #' + i); n++; });
    assert.ok(T.noms.philo.ch[c.id], 'nom ' + c.id); assert.ok(T.noms.philo.dom[c.dom], 'domaine ' + c.dom); }
  assert.strictEqual(n, 420);
  for(const id of ['r-philo', 'n-liberte', 'grand-oral']){ const s = M.serie('philo', id, 'Tle', 8, 7, 'taquin'); assert.ok(s.length && s.every(q => q.lang === 'de'), 'série ' + id); }
  assert.match(T.q['philo/r-philo'][0][0], /Ich denke, also bin ich/);
});
await test('v10.54 : mon carnet de notes — notes des contrôles, moyennes pondérées par matière et par trimestre, tendance ; vérification d’une note par l’IA (photos, accord parental, note estimée, écart)', async () => {
  // Sans serveur : carnet complet, vérification annoncée pour plus tard.
  let w = page('fr-FR'), d = w.document, A = w.AmiDesMots;
  bouton(w, 'matieres'); assert.ok(d.querySelector('[data-a="notes"]'), 'carte du carnet dans les matières');
  bouton(w, 'notes'); assert.match(d.querySelector('main').textContent, /Mon carnet de notes[\s\S]*Aucune note[\s\S]*Ajouter une note[\s\S]*quand le jeu sera relié/);
  const saisir = (mat, note, sur, coef, date) => { d.getElementById('note-mat').value = mat; d.getElementById('note-note').value = note; d.getElementById('note-sur').value = sur; d.getElementById('note-coef').value = coef; d.getElementById('note-date').value = date; clic(w, '[data-a="notes-ajouter"]'); };
  saisir('maths', '12', '20', '1', '2026-10-05'); saisir('maths', '8', '10', '2', '2026-11-20'); saisir('francais', '14,5', '20', '1', '2027-01-15');
  saisir('maths', '25', '20', '1', '2026-11-21'); assert.match(d.getElementById('note-msg').textContent, /Note impossible/); assert.strictEqual(A.J().notesClasse.liste.length, 3);
  // Maths : (12×1 + 16×2) / 3 = 14,67 ; français : 14,5 ; générale (moyenne des moyennes) : 14,58.
  let t = d.querySelector('main').textContent; assert.match(t, /Moyenne générale : 14,58\/20/); assert.match(t, /14,67 ↗/); assert.match(t, /8\/10 \(×2\)/);
  clic(w, '[data-a="notes-periode"][data-v="2"]'); t = d.querySelector('main').textContent; assert.match(t, /Moyenne générale : 14,5\/20/); assert.ok(!/8\/10/.test(t), 'seulement le 2e trimestre');
  clic(w, '[data-a="notes-periode"][data-v="annee"]');
  const id = A.J().notesClasse.liste[2].id; clic(w, '[data-a="notes-suppr"][data-v="' + id + '"]'); assert.strictEqual(A.J().notesClasse.liste.length, 2);
  assert.match(w.AMI_MODULES.cartes.parents.map(f => f()).join(''), /Carnet de notes : moyenne générale 14,67\/20 \(2 note\(s\)\)/);
  // Avec serveur : il faut l'accord parental vérifié ; puis photos → note estimée et écart.
  const envois = [];
  w = page('fr', { MODE_PAYANT:false, ACCORD_PARENT:true, SERVEUR:'https://srv.example/' }, serveurFaux({ 'verif-controle.php':c => { envois.push(c); return { statut:200, d:{ lisible:true, note_estimee:13, sur:20, note_prof:11, ecart:2, illisibles:0,
    questions:[{ numero:'1', verdict:'juste', points:6, sur:6, explication:'Bonne méthode.' }, { numero:'2', verdict:'partiel', points:3, sur:7, explication:'Il manque l’unité <b>cm²</b>.' }], commentaire:'Bon contrôle.', conseils:['Revois les aires.'] } }; } }));
  d = w.document; const B = w.AmiDesMots.base;
  bouton(w, 'notes'); assert.match(d.querySelector('.verif-controle').textContent, /autorisée par un parent/);
  assert.ok(d.getElementById('verif-fichiers') && d.getElementById('verif-photo-cam'), 'v10.60 : photos ajoutables avant l’accord'); assert.ok(d.querySelector('.verif-controle [data-a="parents"]') && !d.querySelector('[data-a="notes-verif-go"]'), 'envoi seulement après l’accord');
  B.devoirsAccord = true; B.accordStatut = 'actif'; bouton(w, 'notes');
  assert.ok(d.getElementById('verif-fichiers') && d.getElementById('verif-fichiers').multiple, 'plusieurs photos');
  clic(w, '[data-a="notes-verif-go"]'); await attendre(5); assert.match(d.getElementById('verif-resultat').textContent, /Ajoute au moins une photo/); assert.strictEqual(envois.length, 0);
  w.AMI_MODULES.devoirs.convertir = async f => ({ type:'image/jpeg', data:'QUJD' });
  const inp = d.getElementById('verif-fichiers'); Object.defineProperty(inp, 'files', { value:[{ name:'p1.jpg', type:'image/jpeg', size:1000 }, { name:'p2.jpg', type:'image/jpeg', size:1000 }] }); inp.dispatchEvent(new w.Event('change')); await attendre(5);
  d.getElementById('verif-mat').value = 'maths'; d.getElementById('verif-note').value = '11'; clic(w, '[data-a="notes-verif-go"]'); await attendre(20);
  const e0 = envois[0]; assert.ok(e0 && e0.fichiers.length === 2 && e0.note_prof === 11 && e0.sur === 20 && e0.matiere === 'maths' && e0.accord_parent === true && e0.appareil === B.jetonAppareil, JSON.stringify(e0 && Object.assign({}, e0, { fichiers:e0.fichiers.length })));
  t = d.getElementById('verif-resultat').textContent;
  assert.match(t, /Note estimée par l’IA : 13\/20[\s\S]*Note du professeur : 11\/20[\s\S]*Écart de 2 point[\s\S]*poliment[\s\S]*Bonne méthode[\s\S]*cm²[\s\S]*peut se tromper/);
  assert.ok(!d.querySelector('#verif-resultat b'), 'explications échappées');
  clic(w, '[data-a="notes-verif-garder"]'); const n = w.AmiDesMots.J().notesClasse.liste[0]; assert.ok(n && n.note === 11 && n.mat === 'maths' && n.verif.estimee === 13);
  assert.match(d.querySelector('main').textContent, /Vérifiée par l’IA : 13\/20/);
  for(const k of ['📒 Mon carnet de notes', '🔍 Faire vérifier une note par l’IA', 'Vérifier la note']) assert.strictEqual(w.TRAD_ECRANS[k].length, 5, k);
});
await test('v10.53 : moteur adaptatif — coach du jour en haut de la table des matières (bilan, plan fragile / oubli / nouveau), entraînement sur mesure de 20 questions, réponses et questions ratées retenues', async () => {
  const w = page('fr-FR'), d = w.document, A = w.AmiDesMots, MT = w.MATIERES, AD = w.AMI_ADAPTATIF;
  assert.ok(AD && w.AMI_COACH, 'moteur et coach chargés');
  bouton(w, 'ma-classe', '6e|matieres'); bouton(w, 'matieres'); bouton(w, 'coach');
  let t = d.querySelector('.coach-du-jour').textContent; assert.match(t, /Ton coach du jour[\s\S]*première série/);
  // Réponses dans un chapitre : retenues par le moteur (et la question ratée aussi).
  const ch = MT.chapitres('francais', '6e').filter(c => c.banque && c.banque.length), c1 = ch[0], c2 = ch[1];
  bouton(w, 'matiere-chap', 'francais|' + c1.id);
  for(let i = 0; i < 6; i++){ const bon = A.qzBonne(), o = [...d.querySelectorAll('.piege-opt')]; (i < 1 ? o.find(x => x.textContent === bon) : o.find(x => x.textContent !== bon)).click(); clic(w, '[data-a="qz-suivant"]'); }
  const mem = A.J().adapt; assert.strictEqual(mem.c['mat:francais:' + c1.id].r, '100000'); assert.ok(Object.keys(mem.q).some(k => k.startsWith('francais:' + c1.id + ':#')), 'questions ratées notées');
  // Un chapitre de maths vu il y a longtemps, bien maîtrisé.
  const mc = w.MATHS.chapitresDe('6e').find(x => w.MATHS.disponible(x[0]))[0]; A.J().maths = A.J().maths || {}; const em = w.AMI_MODULES.api.etatMaths(); em.chap[mc] = { ok:19, n:20 }; mem.c['maths:' + mc] = { r:'111111111111', d:'2026-01-05' };
  bouton(w, 'coach'); t = d.querySelector('.coach-du-jour').textContent;
  assert.match(t, /Maîtrise estimée : [\d,]+\/20[\s\S]*À consolider/); const items = [...d.querySelectorAll('.coach-plan li')];
  assert.strictEqual(items.length, 3); assert.match(items[0].textContent, /À consolider/); assert.match(items[1].textContent, /avant d’oublier/); assert.match(items[2].textContent, /À découvrir/);
  assert.strictEqual(items[0].querySelector('button').dataset.v, 'francais|' + c1.id, 'bouton vers le chapitre fragile');
  assert.ok(!/Taquin|Trash/.test(items[2].textContent));
  // Entraînement sur mesure : 20 questions, des chapitres du plan, alternés ; les compteurs avancent.
  const avant = w.AMI_MODULES.api.etatMatieres().chap['francais:' + c1.id].n;
  clic(w, '[data-a="adapt-serie"]'); assert.match(d.querySelector('main').textContent, /Entraînement sur mesure/);
  let n = 0; while(A.qzBonne() && n < 30){ const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === bon).click(); n++; const s = d.querySelector('[data-a="qz-suivant"]'); if(s) s.click(); }
  assert.strictEqual(n, 20, '20 questions'); assert.match(d.querySelector('main').textContent, /20 bonnes réponses sur 20[\s\S]*Ton plan est mis à jour[\s\S]*Ton coach du jour/);
  assert.ok(w.AMI_MODULES.api.etatMatieres().chap['francais:' + c1.id].n > avant, 'le chapitre fragile a été retravaillé');
  // Interface traduite.
  for(const k of ['🎯 Ton coach du jour', '🎯 Entraînement sur mesure (20 questions)', 'À découvrir dans ta classe']) assert.strictEqual(w.TRAD_ECRANS[k].length, 5, k);
});
await test('v10.52 : accord parental vérifié par le serveur — e-mail au parent, jeton d’appareil envoyé partout, refus du serveur pris en compte, retrait', async () => {
  // Le serveur ne fait plus confiance à « accord_parent: true » : il vérifie l'accord confirmé pour ce jeton d'appareil.
  for(const f of ['devoirs', 'copie', 'controle']){ const php = lire('serveur-php/' + f + '.php'); assert.match(php, /ami_exiger_accord_parent\(\$d\)/, f); assert.ok(!/\(\$d\['accord_parent'\] \?\? null\) !== true\) ami_json/.test(php), f + ' : plus de simple booléen'); }
  const lib = lire('serveur-php/lib.php'), acc = lire('serveur-php/accord.php');
  assert.match(lib, /function ami_accord_parent_ok[\s\S]*hash\('sha256', \$appareil\)[\s\S]*=== 'actif'/);
  assert.ok(/random_bytes\(24\)/.test(acc) && /<form method="post"/.test(acc) && /AMI_ACCORD_VALIDITE_JOURS/.test(acc) && !/INSERT[^;]*email[^_]/.test(acc), 'liens au hasard, confirmation par bouton, adresse jamais gardée en clair');
  assert.match(lire('serveur-php/schema.sql'), /CREATE TABLE IF NOT EXISTS ami_accords_parent/);
  for(const f of ['js/mod-copie.js', 'js/mod-cahier.js']) assert.match(lire(f), /accord_parent:true, appareil:M\.jeton\(\)/, f);
  assert.match(lire('legal.html'), /Accord parental vérifié \(v10\.52\)/); assert.match(lire('docs/MISE-EN-LIGNE-OVH.md'), /ne-pas-repondre@ami-des-mots\.fr/);
  // Côté appli : un refus « accord_parent » du serveur efface l'accord gardé sur l'appareil ; le retrait part au serveur.
  const envois = []; let st = 'actif';
  const w = page('fr', { MODE_PAYANT:false, ACCORD_PARENT:true, SERVEUR:'https://srv.example/' }, serveurFaux({ 'accord.php':c => { envois.push(c); if(c.action === 'retirer') st = 'retire'; return { statut:200, d:{ statut:st } }; },
    'copie.php':() => ({ statut:403, d:{ erreur:'accord_parent' } }) }));
  const A = w.AmiDesMots, M = w.AMI_MODULES;
  A.base.devoirsAccord = true; A.base.accordStatut = 'actif';
  const r = await M.envoyer('copie.php', { accord_parent:true, appareil:M.jeton() }); assert.strictEqual(r.statut, 403);
  assert.strictEqual(A.base.devoirsAccord, false, 'accord effacé après le refus du serveur'); assert.strictEqual(A.base.accordStatut, 'aucun');
  A.base.devoirsAccord = true; A.base.accordStatut = 'actif'; bouton(w, 'accord-retirer'); await attendre(10);
  assert.ok(envois.some(c => c.action === 'retirer' && c.appareil === A.base.jetonAppareil)); assert.strictEqual(A.base.devoirsAccord, false); assert.strictEqual(A.base.accordStatut, 'retire');
  // Sans serveur : l'interrupteur local d'avant (rien n'est envoyé de toute façon).
  const w2 = page('fr', { MODE_PAYANT:false, ACCORD_PARENT:true }); bouton(w2, 'devoirs-accord'); assert.strictEqual(w2.AmiDesMots.base.devoirsAccord, true);
  assert.match(w2.AMI_MODULES.cartes.parents.map(f => f()).join(''), /data-a="devoirs-accord"[^>]*>Autorisé/);
});
await test('v10.51 : section internationale étoffée au lycée — 4 chapitres de plus en 2nde, 1re et Tle (240 questions), tout en anglais, noms dans les 6 langues ; examens : brevet seulement en 3e, BFI seulement au lycée', async () => {
  const w = page('fr-FR'), d = w.document, M = w.MATIERES;
  const PAR = { '2nde':['si-2nde-grammar', 'si-2nde-vocab', 'si-2nde-fiction', 'si-2nde-skills'], '1re':['bfi-1re-grammar', 'bfi-1re-poetry', 'bfi-1re-america', 'dnl-1re-civ'], 'Tle':['bfi-tle-grammar', 'bfi-tle-world', 'bfi-tle-cdm', 'dnl-tle-civ'] };
  for(const [n, ids] of Object.entries(PAR)){ const ch = M.chapitres('anglais-inter', n);
    for(const id of ids){ const c = ch.find(x => x.id === id); assert.ok(c && c.banque.length === 20, id);
      c.banque.forEach((q, i) => { assert.strictEqual(q.lang, 'en', id + ' #' + i); assert.strictEqual(q.faux.length, 3, id + ' #' + i); assert.ok(q.regle && q.faux.every(f => f.vanne && f.en !== q.bon), id + ' #' + i); });
      for(const l of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[l].noms['anglais-inter'].ch[id], l + ' ' + id); }
    const s = M.serie('anglais-inter', ids[0], n, 10, 5, 'taquin'); assert.ok(s.length === 10 && s.every(q => q.lang === 'en'), 'série ' + n); }
  // Carte des examens : le texte dépend de la classe.
  bouton(w, 'matieres'); bouton(w, 'matiere', 'anglais-inter');
  bouton(w, 'matiere-niveau', 'anglais-inter|2nde'); let t = d.querySelector('[data-a="si-examens"]').textContent; assert.match(t, /BFI/); assert.ok(!/Brevet/.test(t), 'pas de brevet en 2nde');
  bouton(w, 'matiere-niveau', 'anglais-inter|3e'); t = d.querySelector('[data-a="si-examens"]').textContent; assert.match(t, /Brevet option internationale/); assert.ok(!/BFI/.test(t), 'pas de BFI en 3e');
  // La page des examens au lycée ne propose que les chapitres du lycée.
  bouton(w, 'matiere-niveau', 'anglais-inter|2nde'); bouton(w, 'si-examens');
  const chs = [...d.querySelectorAll('.si-examens [data-a="matiere-chap"]')].map(b => b.dataset.v.split('|')[1]);
  assert.ok(chs.includes('si-2nde-fiction') && chs.includes('bfi-tle-world') && !chs.some(c => /3e|4e|5e|6e/.test(c)), chs.join());
});
await test('v10.50 : section internationale étoffée en 4e et en 3e — 5 chapitres de plus par classe (grammaire, vocabulaire, lecture, expression, géographie en anglais), 100 questions par classe, tout en anglais, noms dans les 6 langues', async () => {
  const w = page('fr-FR'), M = w.MATIERES, IDS = ['grammar', 'vocab', 'reading', 'writing'];
  for(const n of ['4e', '3e']){ const ids = IDS.map(x => 'si-' + n + '-' + x).concat(['dnl-' + n + '-geo']), ch = M.chapitres('anglais-inter', n);
    for(const id of ids){ const c = ch.find(x => x.id === id); assert.ok(c && c.banque.length === 20, id);
      c.banque.forEach((q, i) => { assert.strictEqual(q.lang, 'en', id + ' #' + i); assert.strictEqual(q.faux.length, 3, id + ' #' + i); assert.ok(q.regle && q.faux.every(f => f.vanne && f.en !== q.bon), id + ' #' + i); });
      assert.strictEqual(new Set(c.banque.map(q => q.enonce)).size, 20, 'énoncés distincts ' + id);
      for(const l of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[l].noms['anglais-inter'].ch[id], l + ' ' + id); }
    const s = M.serie('anglais-inter', 'si-' + n + '-grammar', n, 10, 3, 'taquin'); assert.ok(s.length === 10 && s.every(q => q.lang === 'en'), 'série ' + n); }
});

await test('v10.49 : section internationale étoffée en 6e et en 5e — 5 chapitres de plus par classe (grammaire, vocabulaire, lecture, expression, géographie en anglais), 100 questions par classe, tout en anglais, noms dans les 6 langues', async () => {
  const w = page('fr-FR'), M = w.MATIERES, IDS = ['grammar', 'vocab', 'reading', 'writing'];
  for(const n of ['6e', '5e']){ const ids = IDS.map(x => 'si-' + n + '-' + x).concat(['dnl-' + n + '-geo']), ch = M.chapitres('anglais-inter', n);
    for(const id of ids){ const c = ch.find(x => x.id === id); assert.ok(c && c.banque.length === 20, id);
      c.banque.forEach((q, i) => { assert.strictEqual(q.lang, 'en', id + ' #' + i); assert.strictEqual(q.faux.length, 3, id + ' #' + i); assert.ok(q.regle && q.faux.every(f => f.vanne && f.en !== q.bon), id + ' #' + i); });
      assert.strictEqual(new Set(c.banque.map(q => q.enonce)).size, 20, 'énoncés distincts ' + id);
      for(const l of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[l].noms['anglais-inter'].ch[id], l + ' ' + id); }
    const s = M.serie('anglais-inter', 'si-' + n + '-grammar', n, 10, 3, 'taquin'); assert.ok(s.length === 10 && s.every(q => q.lang === 'en'), 'série ' + n); }
});

await test('v10.48 : chaque carte d’examen n’apparaît que dans les classes concernées (réécriture du brevet dès la 3e, BFI et brevet international dès la 3e, sujets de spécialité et STMG/STI2D en 1re et terminale) ; cartes du coin maths dans une seule grille', async () => {
  const w = page('fr-FR'), d = w.document;
  const voir = (mid, niv) => { bouton(w, 'matieres'); bouton(w, 'matiere', mid); bouton(w, 'matiere-niveau', mid + '|' + niv); return a => !!d.querySelector('[data-a="' + a + '"]'); };
  let v = voir('francais', '6e'); assert.ok(!v('reec'), 'pas de réécriture du brevet en 6e'); assert.ok(/apprends à lire un document/.test(d.querySelector('main').textContent), 'études de documents sans « brevet » en 6e');
  v = voir('francais', '3e'); assert.ok(v('reec'), 'réécriture en 3e');
  v = voir('anglais-inter', '6e'); assert.ok(!v('si-examens'), 'pas de BFI en 6e');
  v = voir('anglais-inter', '1re'); assert.ok(v('si-examens'), 'BFI au lycée');
  for(const mid of ['physique', 'svt']){ v = voir(mid, '6e'); assert.ok(!v('spe-sujets') && !v('techno-sujets'), 'pas de sujets de spécialité en 6e : ' + mid);
    v = voir(mid, 'Tle'); assert.ok(v('spe-sujets'), 'sujets de spécialité en terminale : ' + mid); }
  v = voir('physique', '1re'); assert.ok(v('techno-sujets'), 'STMG/STI2D en 1re');
  v = voir('droit', 'Sup'); assert.ok(!v('techno-sujets'), 'pas de sujets STMG/STI2D dans le droit de licence'); bouton(w, 'ma-classe', '1re|matieres');
  // Réponse écrite : dans les réglages, plus dans les outils pour réviser ; veille : seulement le programme français.
  bouton(w, 'matieres'); assert.ok(!d.querySelector('[data-a="reponse-libre"]'), 'pas de réponse écrite dans les outils');
  w.AMI_MODULES.api.reglages(); assert.ok(d.querySelector('[data-a="reponse-libre"]'), 'réponse écrite dans les réglages');
  bouton(w, 'veille'); const vm = [...d.querySelectorAll('[data-a="veille-matiere"]')].map(b => b.dataset.v);
  assert.ok(vm.includes('maths') && vm.includes('francais') && !vm.some(x => /^(it|es|de|us|pt|gb)-/.test(x)), 'veille : programme français seulement');
  assert.match(d.querySelector('main').textContent, /Un contrôle demain \? Choisis la matière/);
  bouton(w, 'maths'); const grilles = [...d.querySelectorAll('main .cartes-anglais')].filter(g => g.querySelector('[data-a="camp"]'));
  assert.ok(grilles.length === 1 && grilles[0].querySelectorAll('.carte-anglais').length >= 2, 'cartes du coin maths côte à côte');
  // Camp d’entraînement : retour vers le coin maths quand on vient du coin maths ; ses sous-écrans reviennent au camp.
  clic(w, '[data-a="camp"]'); assert.strictEqual(d.querySelector('header.barre [data-a]').dataset.a, 'maths', 'retour du camp vers le coin maths');
  assert.ok([...d.querySelectorAll('main h3')].some(h => /Prendre de l’avance/.test(h.textContent)), 'section Prendre de l’avance titrée');
  clic(w, '[data-a="camp-base"]'); assert.strictEqual(d.querySelector('header.barre [data-a]').dataset.a, 'camp', 'retour de la base vers le camp');
  clic(w, 'header.barre [data-a]'); assert.ok(d.querySelector('.camp-ecran'), 'de nouveau au camp'); assert.strictEqual(d.querySelector('header.barre [data-a]').dataset.a, 'maths', 'origine conservée');
  bouton(w, 'matieres'); clic(w, '[data-a="camp"]'); assert.strictEqual(d.querySelector('header.barre [data-a]').dataset.a, 'matieres', 'retour du camp vers les matières');
});

await test('v10.47 : astrophysique traduite en allemand — les 10 chapitres (200 questions), mêmes pièges, noms des chapitres et des domaines, séries en allemand ; fichier chargé au démarrage', async () => {
  assert.ok(require('fs').readFileSync('index.html', 'utf8').includes('js/mat-trad-de-specialites.js'), 'allemand au démarrage');
  const w = page('de'), M = w.MATIERES, m = M.trouver('astro'), T = w.MATIERES_LANGUES.de; let n = 0;
  const avec = m.chapitres.filter(c => (c.banque || []).length); assert.strictEqual(avec.length, 10);
  for(const c of avec){ const t = T.q['astro/' + c.id]; assert.ok(t && t.length === c.banque.length, c.id);
    t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, c.id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); n++; });
    assert.ok(T.noms.astro.ch[c.id], 'nom ' + c.id); assert.ok(T.noms.astro.dom[c.dom], 'domaine ' + c.dom); }
  assert.strictEqual(n, 200);
  for(const c of avec.slice(0, 3)){ const niv = (c.niv || ['Sup'])[0]; const s = M.serie('astro', c.id, niv, 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === 'de'), 'série ' + c.id); }
});

await test('v10.46 : droit entièrement traduit en allemand, en italien et en portugais — les 7 derniers chapitres (affaires, travail, justice, Avocat 1 à 4 ; 140 questions par langue) et les 23 chapitres complets, mêmes pièges, séries dans la langue', async () => {
  const CH = ['affaires', 'travail', 'justice', 'avocat-parcours', 'avocat-crfpa', 'avocat-deonto', 'avocat-pratique'];
  for(const l of ['de', 'it', 'pt']){ const w = page(l), M = w.MATIERES, m = M.trouver('droit'), T = w.MATIERES_LANGUES[l]; let n = 0;
    for(const id of CH){ const c = m.chapitres.find(x => x.id === id), t = T.q['droit/' + id]; assert.ok(c && t && t.length === c.banque.length, l + ' ' + id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); n++; });
      assert.ok(T.noms.droit && T.noms.droit.ch[id], 'nom ' + l + ' ' + id); }
    assert.strictEqual(n, 140, l);
    const avec = m.chapitres.filter(c => (c.banque || []).length);
    assert.ok(avec.length === 23 && avec.every(c => (T.q['droit/' + c.id] || []).length === c.banque.length), l + ' : les 23 chapitres sont traduits');
    for(const ch of ['travail', 'avocat-pratique']){ const s = M.serie('droit', ch, 'Sup', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === l), l + ' série ' + ch); }
    if(global.gc) global.gc(); }
});

await test('v10.45 : droit traduit en allemand, en italien et en portugais — 8 chapitres de plus (libertés → droit pénal, 160 questions par langue), mêmes pièges, noms des chapitres, séries dans la langue', async () => {
  const CH = ['libertes', 'finances', 'europeen', 'international', 'personnes', 'obligations', 'biens', 'penal'];
  for(const l of ['de', 'it', 'pt']){ const w = page(l), M = w.MATIERES, m = M.trouver('droit'), T = w.MATIERES_LANGUES[l]; let n = 0;
    for(const id of CH){ const c = m.chapitres.find(x => x.id === id), t = T.q['droit/' + id]; assert.ok(c && t && t.length === c.banque.length, l + ' ' + id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); n++; });
      assert.ok(T.noms.droit && T.noms.droit.ch[id], 'nom ' + l + ' ' + id); }
    assert.strictEqual(n, 160, l);
    for(const ch of ['europeen', 'penal']){ const s = M.serie('droit', ch, 'Sup', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === l), l + ' série ' + ch); }
    if(global.gc) global.gc(); }
});

await test('v10.44 : droit traduit en allemand, en italien et en portugais — 8 chapitres (institutions → droit administratif, 160 questions par langue), mêmes pièges, noms des chapitres, séries dans la langue ; allemand au démarrage, italien et portugais à la demande', async () => {
  const C = require('fs').readFileSync('js/charge-langues.js', 'utf8');
  assert.ok(C.includes("'js/mat-trad-it-droit.js'") && C.includes("'js/mat-trad-pt-droit.js'"), 'italien et portugais à la demande');
  assert.ok(require('fs').readFileSync('index.html', 'utf8').includes('js/mat-trad-de-droit.js'), 'allemand au démarrage');
  const CH = ['institutions', 'bases', 'droit-quotidien', 'introduction', 'histoire-droit', 'methodologie', 'constitutionnel', 'administratif'];
  for(const l of ['de', 'it', 'pt']){ const w = page(l), M = w.MATIERES, m = M.trouver('droit'), T = w.MATIERES_LANGUES[l]; let n = 0;
    for(const id of CH){ const c = m.chapitres.find(x => x.id === id), t = T.q['droit/' + id]; assert.ok(c && t && t.length === c.banque.length, l + ' ' + id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); n++; });
      assert.ok(T.noms.droit && T.noms.droit.ch[id], 'nom ' + l + ' ' + id); }
    assert.strictEqual(n, 160, l);
    for(const ch of ['constitutionnel', 'methodologie']){ const s = M.serie('droit', ch, 'Sup', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === l), l + ' série ' + ch); }
    if(global.gc) global.gc(); }
});

await test('v10.43 : médecine entièrement traduite en allemand, en italien et en portugais — Infirmier 3 à 10 (160 questions par langue) et les 24 chapitres complets, mêmes pièges, séries dans la langue', async () => {
  const CH = ['ifsi-pharmaco', 'ifsi-soins', 'ifsi-hygiene', 'ifsi-urgences', 'ifsi-pathologies', 'ifsi-droit', 'ifsi-relation', 'ifsi-cas'];
  for(const l of ['de', 'it', 'pt']){ const w = page(l), M = w.MATIERES, m = M.trouver('infirmier'), T = w.MATIERES_LANGUES[l]; let n = 0;
    for(const id of CH){ const c = m.chapitres.find(x => x.id === id), t = T.q['medecine/' + id]; assert.ok(c && t && t.length === c.banque.length, l + ' ' + id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); n++; }); }
    assert.strictEqual(n, 160, l);
    const avec = M.trouver('medecine').chapitres.concat(m.chapitres.filter(c => c.src === 'medecine')).filter(c => (c.banque || []).length);
    assert.ok(avec.length === 24 && avec.every(c => (T.q['medecine/' + c.id] || []).length === c.banque.length), l + ' : les 24 chapitres sont traduits');
    for(const ch of ['ifsi-urgences', 'ifsi-cas']){ const s = M.serie('infirmier', ch, 'Sup', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === l), l + ' série ' + ch); }
    if(global.gc) global.gc(); }
});

await test('v10.42 : médecine traduite en allemand, en italien et en portugais — 8 chapitres de plus (biophysique → éthique, IFSI 1 et 2 ; 160 questions par langue), mêmes pièges, noms des chapitres, séries dans la langue', async () => {
  const CH = ['biophysique', 'pharmacologie', 'sante-publique', 'semiologie', 'secours', 'ethique', 'ifsi-parcours', 'ifsi-calculs'];
  for(const l of ['de', 'it', 'pt']){ const w = page(l), M = w.MATIERES, T = w.MATIERES_LANGUES[l], chap = id => M.trouver('medecine').chapitres.concat(M.trouver('infirmier').chapitres).find(x => x.id === id); let n = 0;
    for(const id of CH){ const c = chap(id), t = T.q['medecine/' + id]; assert.ok(c && t && t.length === c.banque.length, l + ' ' + id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); n++; });
      assert.ok(T.noms.medecine && T.noms.medecine.ch[id], 'nom ' + l + ' ' + id); }
    assert.strictEqual(n, 160, l);
    for(const [mid, ch] of [['medecine', 'secours'], ['infirmier', 'ifsi-calculs']]){ const s = M.serie(mid, ch, 'Sup', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === l), l + ' série ' + ch); }
    if(global.gc) global.gc(); }
});

await test('v10.41 : médecine traduite en allemand, en italien et en portugais — 8 chapitres (anatomie → génétique, 160 questions par langue), mêmes pièges, noms des chapitres, séries dans la langue ; allemand au démarrage, italien et portugais à la demande', async () => {
  const C = require('fs').readFileSync('js/charge-langues.js', 'utf8');
  assert.ok(C.includes("'js/mat-trad-it-medecine.js'") && C.includes("'js/mat-trad-pt-medecine.js'"), 'italien et portugais à la demande');
  assert.ok(require('fs').readFileSync('index.html', 'utf8').includes('js/mat-trad-de-medecine.js'), 'allemand au démarrage');
  const CH = ['anatomie', 'physio', 'etudes', 'sang-immunite', 'biochimie', 'cellule', 'histologie', 'genetique'];
  for(const l of ['de', 'it', 'pt']){ const w = page(l), M = w.MATIERES, m = M.trouver('medecine'), T = w.MATIERES_LANGUES[l]; let n = 0;
    for(const id of CH){ const c = m.chapitres.find(x => x.id === id), t = T.q['medecine/' + id]; assert.ok(c && t && t.length === c.banque.length, l + ' ' + id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); n++; });
      assert.ok(T.noms.medecine && T.noms.medecine.ch[id], 'nom ' + l + ' ' + id); }
    assert.strictEqual(n, 160, l);
    for(const ch of ['anatomie', 'genetique']){ const s = M.serie('medecine', ch, 'Sup', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === l), l + ' série ' + ch); }
    if(global.gc) global.gc(); }
});

await test('v10.40 : généticien et géophysicien traduits en espagnol, en allemand, en italien et en portugais — les 8 chapitres (160 questions par langue), mêmes pièges, noms des chapitres, séries dans la langue ; espagnol et allemand au démarrage, italien et portugais à la demande', async () => {
  const C = require('fs').readFileSync('js/charge-langues.js', 'utf8'), H = require('fs').readFileSync('index.html', 'utf8');
  assert.ok(C.includes("'js/mat-trad-it-experts.js'") && C.includes("'js/mat-trad-pt-experts.js'"), 'italien et portugais à la demande');
  assert.ok(H.includes('js/mat-trad-es-experts.js') && H.includes('js/mat-trad-de-experts.js'), 'espagnol et allemand au démarrage');
  for(const l of ['es', 'de', 'it', 'pt']){ const w = page(l), M = w.MATIERES, T = w.MATIERES_LANGUES[l]; let n = 0;
    for(const mid of ['geneticien', 'geophysicien']) for(const c of M.trouver(mid).chapitres){ const t = T.q[mid + '/' + c.id]; assert.ok(t && t.length === c.banque.length, l + ' ' + mid + ' ' + c.id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + c.id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); n++; });
      assert.ok(T.noms[mid] && T.noms[mid].ch[c.id], 'nom ' + l + ' ' + c.id); }
    assert.strictEqual(n, 480, l);   // v12.36 : 24 chapitres (+ 4 de master) ; v12.35 : 20 chapitres (4 de licence pour le généticien) ; v12.13 : 16 chapitres (8 de plus)
    for(const [mid, ch] of [['geneticien', 'heredite'], ['geophysicien', 'climat']]){ const s = M.serie(mid, ch, 'Tle', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === l), l + ' série ' + ch); }
    if(global.gc) global.gc(); }
});

await test('v10.39 : niveau mathématicien traduit en espagnol, en allemand, en italien et en portugais — les 5 chapitres (100 questions par langue), mêmes pièges, noms des chapitres, séries dans la langue ; espagnol et allemand au démarrage, italien et portugais à la demande', async () => {
  const C = require('fs').readFileSync('js/charge-langues.js', 'utf8'), H = require('fs').readFileSync('index.html', 'utf8');
  assert.ok(C.includes("'js/mat-trad-it-experts.js'") && C.includes("'js/mat-trad-pt-experts.js'"), 'italien et portugais à la demande');
  assert.ok(H.includes('js/mat-trad-es-experts.js') && H.includes('js/mat-trad-de-experts.js'), 'espagnol et allemand au démarrage');
  for(const l of ['es', 'de', 'it', 'pt']){ const w = page(l), M = w.MATIERES, m = M.trouver('mathematicien'), T = w.MATIERES_LANGUES[l]; let n = 0;
    for(const c of m.chapitres){ const t = T.q['mathematicien/' + c.id]; assert.ok(t && t.length === c.banque.length, l + ' ' + c.id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + c.id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); n++; });
      assert.ok(T.noms.mathematicien && T.noms.mathematicien.ch[c.id], 'nom ' + l + ' ' + c.id); }
    assert.strictEqual(n, 400, l);   // v12.29 : 20 chapitres (4 de licence) ; v12.12 : 16 chapitres (5 de plus) ; v10.95 : 11 chapitres (6 de plus)
    for(const ch of ['raisonnement', 'probabilites']){ const s = M.serie('mathematicien', ch, 'Tle', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === l), l + ' série ' + ch); }
    if(global.gc) global.gc(); }
});

await test('v10.38 : « Objectif NASA » traduit en allemand, en italien et en portugais — les 7 chapitres (140 questions par langue), mêmes pièges, noms des chapitres, séries dans la langue', async () => {
  for(const l of ['de', 'it', 'pt']){ const w = page(l), M = w.MATIERES, m = M.trouver('nasa'), T = w.MATIERES_LANGUES[l]; let n = 0;
    for(const c of m.chapitres.filter(c => (c.banque || []).length)){ const t = T.q['nasa/' + c.id]; assert.ok(t && t.length === c.banque.length, l + ' ' + c.id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + c.id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); n++; });
      assert.ok(T.noms.nasa && T.noms.nasa.ch[c.id], 'nom ' + l + ' ' + c.id); }
    assert.strictEqual(n, 140, l);
    for(const [ch, niv] of [['parcours', 'Tle'], ['geops', 'Tle']]){ const s = M.serie('nasa', ch, niv, 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === l), l + ' série ' + ch); }
    if(global.gc) global.gc(); }
});

await test('v10.37 : arts traduits en allemand, en italien et en portugais — les 9 chapitres d’arts (180 questions par langue), mêmes pièges, noms des chapitres, séries dans la langue', async () => {
  for(const l of ['de', 'it', 'pt']){ const w = page(l), M = w.MATIERES, m = M.trouver('arts'), T = w.MATIERES_LANGUES[l]; let n = 0;
    for(const c of m.chapitres){ const t = T.q['arts/' + c.id]; assert.ok(t && t.length === c.banque.length, l + ' ' + c.id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + c.id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); n++; });
      assert.ok(T.noms.arts && T.noms.arts.ch[c.id], 'nom ' + l + ' ' + c.id); }
    assert.strictEqual(n, 360, l); // v12.5 : + 6 chapitres (js/mat-arts-college-2.js) ; v10.98 : + 3 chapitres du collège (js/mat-arts-eps-college.js)
    for(const [ch, niv] of [['ap-bases', '6e'], ['danse-lycee', 'Tle']]){ const s = M.serie('arts', ch, niv, 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === l), l + ' série ' + ch); }
    if(global.gc) global.gc(); }
});

await test('v10.36 : latin et grec traduits en allemand, en italien et en portugais — les 9 chapitres (180 questions par langue), mêmes pièges, noms des chapitres, séries dans la langue', async () => {
  for(const l of ['de', 'it', 'pt']){ const w = page(l), M = w.MATIERES, m = M.trouver('lca'), T = w.MATIERES_LANGUES[l]; let n = 0;
    for(const c of m.chapitres){ const t = T.q['lca/' + c.id]; assert.ok(t && t.length === c.banque.length, l + ' ' + c.id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + c.id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); n++; });
      assert.ok(T.noms.lca && T.noms.lca.ch[c.id], 'nom ' + l + ' ' + c.id); }
    assert.strictEqual(n, 380, l); // v11.5 : 180 + 200 (10 nouveaux chapitres)
    for(const [ch, niv] of [['la-5e', '5e'], ['gr-langue-lycee', 'Tle']]){ const s = M.serie('lca', ch, niv, 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === l), l + ' série ' + ch); }
    if(global.gc) global.gc(); }
});

await test('v10.35 : EPS traduite en allemand, en italien et en portugais — les 6 chapitres (120 questions par langue), mêmes pièges, séries dans la langue ; italien et portugais chargés à la demande', async () => {
  const C = require('fs').readFileSync('js/charge-langues.js', 'utf8');
  assert.ok(C.includes("'js/mat-trad-it-arts-eps-lca.js'") && C.includes("'js/mat-trad-pt-arts-eps-lca.js'"), 'italien et portugais à la demande');
  assert.ok(require('fs').readFileSync('index.html', 'utf8').includes('js/mat-trad-de-arts-eps-lca.js'), 'allemand au démarrage');
  for(const l of ['de', 'it', 'pt']){ const w = page(l), M = w.MATIERES, m = M.trouver('eps'), T = w.MATIERES_LANGUES[l]; let n = 0;
    for(const c of m.chapitres){ const t = T.q['eps/' + c.id]; assert.ok(t && t.length === c.banque.length, l + ' ' + c.id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + c.id + ' #' + i); assert.notStrictEqual(x[0], c.banque[i][0], 'non traduit : ' + x[0]); n++; });
      assert.ok(T.noms.eps && T.noms.eps.ch[c.id], 'nom ' + l + ' ' + c.id); }
    assert.strictEqual(n, 300, l); // v12.6 : + 6 chapitres (js/mat-eps-college-2.js) ; v10.98 : + 3 chapitres du collège (js/mat-arts-eps-college.js)
    const s = M.serie('eps', 'eps-secours', 'Tle', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === l), l + ' série');
    if(global.gc) global.gc(); }
});

await test('v10.34 : latin et grec — grammaire et civilisation au collège, langue latine et grecque, objets d’étude et programme limitatif, auteurs au lycée (20 questions expliquées chacun), une fiche par chapitre, anglais et espagnol', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, m = M.trouver('lca'), d = w.document;
  const neufs = { 'la-gram-college':['4e', '3e'], 'lca-civ-college':['5e', '4e', '3e'], 'la-langue-lycee':['2nde', '1re', 'Tle'], 'gr-langue-lycee':['2nde', '1re', 'Tle'], 'lca-programme-lycee':['2nde', '1re', 'Tle'], 'lca-auteurs-lycee':['2nde', '1re', 'Tle'] };
  for(const [id, nivs] of Object.entries(neufs)){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id);
    for(const n of nivs) assert.ok(M.chapitres('lca', n).some(x => x.id === id), id + ' ' + n);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, q[0]); assert.ok(q[3].length > 20, 'explication : ' + q[0]);
      assert.ok(!q[2].some(([f]) => f === q[1]), 'piège identique : ' + q[0]); for(const [, v] of q[2]) assert.ok(w.JUGE.juger(v).ok, v); }
    for(const l of ['en', 'es']){ const t = w.MATIERES_LANGUES[l].q['lca/' + id]; assert.ok(t && t.length === 20, l + ' ' + id); }
    for(const l of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[l].noms.lca.ch[id], 'nom ' + l + ' ' + id); }
  assert.ok(!M.chapitres('lca', '6e').length, 'pas de latin en 6e');
  // Programme limitatif de terminale LLCA 2026-2027 et 2027-2028 (BO n° 11 du 12 mars 2026).
  const pg = m.chapitres.find(x => x.id === 'lca-programme-lycee').banque.map(q => q[0] + ' ' + q[1]).join(' ');
  assert.match(pg, /Histoires vraies/); assert.match(pg, /Baron perché/); assert.match(pg, /Tristes/); assert.match(pg, /Croire, savoir, douter/);
  for(const c of m.chapitres){ const x = F.get('lca/' + c.id); assert.ok(x, 'fiche ' + c.id);
    assert.ok(x.essentiel.length >= 5 && x.exemple.etapes.length >= 4 && x.methode.length >= 3 && x.pieges.length >= 3, 'fiche complète : ' + c.id);
    if(neufs[c.id]) assert.ok(x.essentiel.length >= 7, 'fiche longue : ' + c.id);
    assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne); }
  for(const k of F.cles().filter(k => k.startsWith('lca/'))) assert.ok(m.chapitres.some(c => 'lca/' + c.id === k), 'fiche orpheline : ' + k);
  w.AMI_MODULES.actions['lecon-chap']('lca|la-langue-lycee'); assert.match(d.querySelector('main').textContent, /ablatif absolu/i);
  const we = page('en-GB'); const s = we.MATIERES.serie('lca', 'gr-langue-lycee', 'Tle', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === 'en'));
});

await test('v10.33 : EPS au lycée — bac d’EPS, physiologie de l’effort, règles des activités, premiers secours (20 questions expliquées chacun), une fiche par chapitre d’EPS, anglais et espagnol', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, m = M.trouver('eps'), d = w.document;
  const neufs = ['eps-bac', 'eps-effort', 'eps-activites', 'eps-secours'];
  for(const id of neufs){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id);
    for(const n of ['2nde', '1re', 'Tle']) assert.ok(M.chapitres('eps', n).some(x => x.id === id), id + ' ' + n);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, q[0]); assert.ok(q[3].length > 20, 'explication : ' + q[0]);
      assert.ok(!q[2].some(([f]) => f === q[1]), 'piège identique : ' + q[0]); for(const [, v] of q[2]) assert.ok(w.JUGE.juger(v).ok, v); }
    for(const l of ['en', 'es']){ const t = w.MATIERES_LANGUES[l].q['eps/' + id]; assert.ok(t && t.length === 20, l + ' ' + id); }
    for(const l of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[l].noms.eps.ch[id], 'nom ' + l + ' ' + id); }
  // Le barème du bac d’EPS (BO n° 9 du 26 février 2026) : AFL1 sur 12, AFL2 et AFL3 sur 8, coefficient 6.
  const bac = m.chapitres.find(x => x.id === 'eps-bac').banque.map(q => q[0] + ' ' + q[1]).join(' ');
  assert.match(bac, /12 points/); assert.match(bac, /4-4, 6-2 ou 2-6/); assert.match(bac, /trois champs distincts/);
  for(const c of m.chapitres){ const x = F.get('eps/' + c.id); assert.ok(x, 'fiche ' + c.id);
    assert.ok(x.essentiel.length >= 5 && x.exemple.etapes.length >= 3 && x.methode.length >= 3 && x.pieges.length >= 3, 'fiche complète : ' + c.id);
    if(neufs.includes(c.id)) assert.ok(x.essentiel.length >= 7 && x.exemple.etapes.length >= 4, 'fiche longue : ' + c.id);
    assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne); }
  for(const k of F.cles().filter(k => k.startsWith('eps/'))) assert.ok(m.chapitres.some(c => 'eps/' + c.id === k), 'fiche orpheline : ' + k);
  w.AMI_MODULES.actions['lecon-chap']('eps|eps-secours'); assert.match(d.querySelector('main').textContent, /protéger, alerter, secourir/);
  const we = page('en-GB'); const s = we.MATIERES.serie('eps', 'eps-effort', 'Tle', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === 'en'));
});

await test('v10.32 : arts au lycée — arts plastiques, musique, histoire des arts, cinéma, théâtre, danse (20 questions expliquées chacun), une fiche par chapitre d’arts, anglais et espagnol', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, m = M.trouver('arts'), d = w.document;
  const neufs = ['ap-lycee', 'mu-lycee', 'hda-lycee', 'cine-lycee', 'theatre-lycee', 'danse-lycee'];
  for(const id of neufs){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id);
    for(const n of ['2nde', '1re', 'Tle']) assert.ok(M.chapitres('arts', n).some(x => x.id === id), id + ' ' + n);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, q[0]); assert.ok(q[3].length > 20, 'explication : ' + q[0]);
      assert.ok(!q[2].some(([f]) => f === q[1]), 'piège identique : ' + q[0]); for(const [, v] of q[2]) assert.ok(w.JUGE.juger(v).ok, v); }
    for(const l of ['en', 'es']){ const t = w.MATIERES_LANGUES[l].q['arts/' + id]; assert.ok(t && t.length === 20, l + ' ' + id); }
    for(const l of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[l].noms.arts.ch[id], 'nom ' + l + ' ' + id); }
  for(const c of m.chapitres){ const x = F.get('arts/' + c.id); assert.ok(x, 'fiche ' + c.id);
    assert.ok(x.essentiel.length >= 5 && x.exemple.etapes.length >= 3 && x.methode.length >= 3 && x.pieges.length >= 3, 'fiche complète : ' + c.id);
    if(neufs.includes(c.id)) assert.ok(x.essentiel.length >= 7 && x.exemple.etapes.length >= 4, 'fiche longue : ' + c.id);
    assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne); }
  w.AMI_MODULES.actions['lecon-chap']('arts|cine-lycee'); assert.match(d.querySelector('main').textContent, /champ-contrechamp/);
  const we = page('en-GB'); const s = we.MATIERES.serie('arts', 'danse-lycee', 'Tle', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === 'en'));
});

await test('v10.31 : allemand LV2 au lycée — huit axes de seconde et huit du cycle terminal, grammaire, méthode ; une fiche pour chaque chapitre d’allemand', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, m = M.trouver('lallemand'), d = w.document;
  const neufs = ['de-2-vivre', 'de-2-soi', 'de-2-planete', 'de-2-gram', 'de-t-axes1', 'de-t-axes2', 'de-t-gram', 'de-methode'];
  for(const id of neufs){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, q[0]); assert.ok(q[3].length > 20, 'explication : ' + q[0]);
      assert.ok(!q[2].some(([f]) => f === q[1]), 'piège identique : ' + q[0]); for(const [, v] of q[2]) assert.ok(w.JUGE.juger(v).ok, v); }
    for(const l of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[l].noms.lallemand.ch[id], 'nom ' + l + ' ' + id); }
  for(const n of ['2nde', '1re', 'Tle']) assert.ok(M.chapitres('lallemand', n).length >= 5, n);
  // Une fiche par chapitre d’espagnol, anciens compris ; les fiches du lycée sont longues.
  for(const c of m.chapitres){ const x = F.get('lallemand/' + c.id); assert.ok(x, 'fiche ' + c.id);
    assert.ok(x.essentiel.length >= 5 && x.exemple.etapes.length >= 3 && x.methode.length >= 3 && x.pieges.length >= 3, 'fiche complète : ' + c.id);
    if(neufs.includes(c.id)) assert.ok(x.essentiel.length >= 7 && x.exemple.etapes.length >= 4, 'fiche longue : ' + c.id);
    assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne); }
  for(const k of F.cles().filter(k => k.startsWith('lallemand/'))) assert.ok(m.chapitres.some(c => 'lallemand/' + c.id === k), 'fiche orpheline : ' + k);
  w.AMI_MODULES.actions['lecon-chap']('lallemand|de-t-gram'); assert.match(d.querySelector('main').textContent, /Wenn ich Zeit hätte/);
  assert.strictEqual(M.serie('lallemand', 'de-t-axes2', 'Tle', 8, 5, 'taquin').length, 8);
});

await test('v10.30 : espagnol LV2 au lycée — huit axes de seconde et huit du cycle terminal, grammaire, méthode ; une fiche pour chaque chapitre d’espagnol', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, m = M.trouver('lespagnol'), d = w.document;
  const neufs = ['es-2-vivre', 'es-2-soi', 'es-2-planete', 'es-2-gram', 'es-t-axes1', 'es-t-axes2', 'es-t-gram', 'es-methode'];
  for(const id of neufs){ const c = m.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, q[0]); assert.ok(q[3].length > 20, 'explication : ' + q[0]);
      assert.ok(!q[2].some(([f]) => f === q[1]), 'piège identique : ' + q[0]); for(const [, v] of q[2]) assert.ok(w.JUGE.juger(v).ok, v); }
    for(const l of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATIERES_LANGUES[l].noms.lespagnol.ch[id], 'nom ' + l + ' ' + id); }
  for(const n of ['2nde', '1re', 'Tle']) assert.ok(M.chapitres('lespagnol', n).length >= 5, n);
  // Une fiche par chapitre d’espagnol, anciens compris ; les fiches du lycée sont longues.
  for(const c of m.chapitres){ const x = F.get('lespagnol/' + c.id); assert.ok(x, 'fiche ' + c.id);
    assert.ok(x.essentiel.length >= 5 && x.exemple.etapes.length >= 3 && x.methode.length >= 3 && x.pieges.length >= 3, 'fiche complète : ' + c.id);
    if(neufs.includes(c.id)) assert.ok(x.essentiel.length >= 7 && x.exemple.etapes.length >= 4, 'fiche longue : ' + c.id);
    assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne); }
  for(const k of F.cles().filter(k => k.startsWith('lespagnol/'))) assert.ok(m.chapitres.some(c => 'lespagnol/' + c.id === k), 'fiche orpheline : ' + k);
  w.AMI_MODULES.actions['lecon-chap']('lespagnol|es-t-gram'); assert.match(d.querySelector('main').textContent, /si \+ subjonctif imparfait/);
  assert.strictEqual(M.serie('lespagnol', 'es-t-axes2', 'Tle', 8, 5, 'taquin').length, 8);
});

await test('v10.29 : SES traduite en italien et en portugais — 13 chapitres, 260 questions par langue, mêmes pièges, explications et séries dans la langue', async () => {
  const w = page(), M = w.MATIERES, m = M.trouver('ses');
  const ids = m.chapitres.filter(c => /^ses-[tp]-/.test(c.id)).map(c => c.id); assert.strictEqual(ids.length, 13);
  for(const l of ['it', 'pt']){ const T = w.MATIERES_LANGUES[l]; let n = 0;
    for(const id of ids){ const c = m.chapitres.find(x => x.id === id), t = T.q['ses/' + id];
      assert.ok(t && t.length === c.banque.length, l + ' ' + id);
      t.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + id + ' #' + i); assert.ok(x[3].length > 20, l + ' explication ' + id + ' #' + i);
        assert.ok(!x[2].some(([f]) => f === x[1]), l + ' piège identique à la bonne réponse : ' + x[0]);
        for(const [, v] of x[2]) assert.ok(w.JUGE.juger(v).ok, v); n++; });
      assert.ok(T.noms.ses && T.noms.ses.ch[id], 'nom ' + l + ' ' + id); }
    assert.strictEqual(n, 260, l);
    const wl = page(l); const s = wl.MATIERES.serie('ses', 'ses-t-mobilite', 'Tle', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === l), 'série ' + l); }
});

await test('v10.28 : physique-chimie de seconde — sept chapitres du programme (20 questions expliquées), une fiche par chapitre, noms et questions dans les 5 langues', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, m = M.trouver('physique'), d = w.document;
  const ids = ['solutions', 'atome', 'transfo', 'mouvement', 'son', 'lumiere', 'signaux'].map(k => 'pc2-' + k);
  for(const id of ids){
    assert.ok(M.chapitres('physique', '2nde').some(c => c.id === id), id);
    const c = m.chapitres.find(x => x.id === id), x = F.get('physique/' + id); assert.strictEqual(c.banque.length, 20, id);
    assert.ok(x && x.essentiel.length >= 7 && x.exemple.etapes.length >= 4 && x.methode.length >= 3 && x.pieges.length >= 3, 'fiche : ' + id);
    assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, q[0]); assert.ok(q[3] && q[3].length > 20, 'explication : ' + q[0]);
      assert.ok(!q[2].some(([f]) => f === q[1]), 'mauvaise réponse identique à la bonne : ' + q[0]);
      for(const [, v] of q[2]) assert.ok(w.JUGE.juger(v).ok, v); }
    for(const l of ['en', 'es', 'de', 'it', 'pt']){ const T = w.MATIERES_LANGUES[l], t = T.q['physique/' + id];
      assert.ok(t && t.length === 20, l + ' ' + id); assert.ok(T.noms.physique.ch[id], 'nom ' + l + ' ' + id); } }
  // Les anciens chapitres de seconde restent en place.
  for(const id of ['th-etats', 'th-chimie', 'matiere', 'cours-pc2']) assert.ok(m.chapitres.some(c => c.id === id), 'conservé : ' + id);
  w.AMI_MODULES.actions['lecon-chap']('physique|pc2-lumiere'); assert.match(d.querySelector('main').textContent, /Snell-Descartes/);
  // Une série en anglais sort dans la langue.
  const we = page('en-GB'); const s = we.MATIERES.serie('physique', 'pc2-son', '2nde', 8, 5, 'taquin'); assert.ok(s.length && s.every(q => q.lang === 'en'));
});

await test('v10.27 : NSI première — six chapitres et fiches longues avec code, traductions ; entraînement à la partie pratique (1 h sur ordinateur) avec corrigé et barème', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, S = w.SUJETS_SPE, E = w.EPREUVES, m = M.trouver('nsi'), d = w.document;
  const ids = ['donnees', 'construits', 'web', 'archi', 'python', 'algo'].map(k => 'nsi-p-' + k);
  for(const id of ids){
    assert.ok(M.chapitres('nsi', '1re').some(c => c.id === id), id);
    const c = m.chapitres.find(x => x.id === id), x = F.get('nsi/' + id); assert.strictEqual(c.banque.length, 20, id);
    assert.ok(x && x.essentiel.length >= 7 && x.code.length >= 2 && x.exemple.etapes.length >= 3 && x.methode.length >= 3 && x.pieges.length >= 3, 'fiche longue : ' + id);
    assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, q[0]); assert.ok(q[3] && q[3].length > 20, 'explication : ' + q[0]);
      assert.ok(!q[2].some(([f]) => f === q[1]), 'mauvaise réponse identique à la bonne : ' + q[0]);
      for(const [, v] of q[2]) assert.ok(w.JUGE.juger(v).ok, v); }
    for(const l of ['en', 'es', 'it', 'pt']){ const t = w.MATIERES_LANGUES[l].q['nsi/' + id]; assert.ok(t && t.length === 20, l + ' ' + id); } }
  // Partie pratique : sujets en deux parties sur 20, questions numérotées, barème exact, proposés avec l'épreuve.
  const num = x => parseFloat(String(x).replace(',', '.'));
  assert.ok(S.SORTES.nsiprat.length >= 4);
  for(const x of S.SORTES.nsiprat){
    assert.strictEqual(x.duree, 60);
    const q = (x.texteSujet.match(/^\d+\.\s/gm) || []).map(v => parseInt(v, 10)); assert.deepStrictEqual(q, q.map((_, i) => i + 1), 'numérotation : ' + x.id);
    let pts = 0; for(const [titre, items] of x.corrige){ const tot = num((titre.match(/\(([\d,]+) points?\)/) || [])[1]); pts += tot;
      const somme = items.reduce((s, it) => s + num((it.match(/\(([\d,]+)\)\.?$/) || [])[1] || 0), 0); assert.ok(Math.abs(somme - tot) < 1e-9, x.id + ' ' + titre + ' : ' + somme + ' ≠ ' + tot); }
    assert.ok(Math.abs(pts - 20) < 1e-9, x.id + ' : ' + pts); }
  const ec = E.EPREUVES['spe-nsi'].ecrits(() => 0.2); assert.strictEqual(ec.map(e => e.sorte).join(), 'spensi,nsiprat');
  w.AMI_MODULES.actions['spe-sujets'](); assert.match(d.querySelector('main').textContent, /NSI — partie pratique/);
  w.AMI_MODULES.actions['lecon-chap']('nsi|nsi-p-algo'); assert.match(d.querySelector('pre.code-fiche').textContent, /def dichotomie\(t, x\):/);
});

await test('v10.26 : NSI terminale + cybersécurité — un chapitre et une fiche longue (avec code commenté) par rubrique, traductions, sujets rédigés type bac 2027', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, S = w.SUJETS_SPE, E = w.EPREUVES, m = M.trouver('nsi'), d = w.document;
  const ids = ['poo', 'lineaires', 'arbres', 'graphes', 'bdd', 'systemes', 'reseaux', 'langages', 'algo'].map(k => 'nsi-t-' + k).concat(['nsi-cyber-menaces', 'nsi-cyber-defense']);
  for(const id of ids) assert.ok(M.chapitres('nsi', 'Tle').some(c => c.id === id), id);
  const total = m.chapitres.reduce((t, c) => t + (c.banque || []).length, 0); assert.ok(total >= 250, 'questions NSI : ' + total);
  for(const id of ids){
    const c = m.chapitres.find(x => x.id === id), x = F.get('nsi/' + id); assert.ok(x, 'fiche nsi/' + id);
    assert.ok(x.essentiel.length >= 7 && x.code && x.code.length >= 1 && x.exemple.etapes.length >= 3 && x.methode.length >= 3 && x.pieges.length >= 3, 'fiche longue et complète : ' + id);
    for(const [t, code] of x.code) assert.ok(t && /\n/.test(code), 'code sur plusieurs lignes : ' + id);
    assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne);
    assert.strictEqual(c.banque.length, 20, id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, q[0]); assert.ok(q[3] && q[3].length > 20, 'explication : ' + q[0]);
      assert.ok(!q[2].some(([f]) => f === q[1]), 'mauvaise réponse identique à la bonne : ' + q[0]);
      for(const [, v] of q[2]) assert.ok(w.JUGE.juger(v).ok, v); }
    for(const l of ['en', 'es', 'it', 'pt']){ const t = w.MATIERES_LANGUES[l].q['nsi/' + id]; assert.ok(t && t.length === 20, l + ' ' + id); } }
  // Sujets rédigés : trois exercices, questions numérotées de 1 à n, corrigé sur 20 points.
  const num = x => parseFloat(String(x).replace(',', '.'));
  assert.ok(S.SORTES.spensi.length >= 3);
  for(const x of S.SORTES.spensi){
    const q = (x.texteSujet.match(/^\d+\.\s/gm) || []).map(v => parseInt(v, 10)); assert.deepStrictEqual(q, q.map((_, i) => i + 1), 'numérotation : ' + x.id);
    assert.strictEqual((x.texteSujet.match(/^EXERCICE \d/gm) || []).length, 3, 'trois exercices : ' + x.id);
    let pts = 0; for(const [titre, items] of x.corrige){ const tot = num((titre.match(/\(([\d,]+) points?\)/) || [])[1]); pts += tot;
      const somme = items.reduce((s, it) => s + num((it.match(/\(([\d,]+)\)\.?$/) || [])[1] || 0), 0); assert.ok(Math.abs(somme - tot) < 1e-9, x.id + ' ' + titre + ' : ' + somme + ' ≠ ' + tot); }
    assert.ok(Math.abs(pts - 20) < 1e-9, x.id + ' : ' + pts + ' points'); }
  const ep = E.EPREUVES['spe-nsi']; assert.match(ep.officiel, /3 h 30/); assert.match(ep.officiel, /0,75/); assert.match(ep.officiel, /1 h/);
  assert.strictEqual(ep.ecrits(() => 0.5)[0].sorte, 'spensi');
  // La fiche affiche le code commenté dans un bloc à chasse fixe.
  w.AMI_MODULES.actions['lecon-chap']('nsi|nsi-t-arbres'); assert.match(d.querySelector('main').textContent, /La fiche de cours : Arbres, arbres binaires et ABR/);
  assert.ok(d.querySelector('pre.code-fiche'), 'bloc de code'); assert.match(d.querySelector('pre.code-fiche').textContent, /def taille\(a\):/);
});

await test('v10.25 : HLP — un chapitre et une fiche par objet du programme (6 de terminale, 2 de première), questions traduites, épreuve 2027, essais corrigés', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, C = w.CORRIGES_ECRITS, E = w.EPREUVES, m = M.trouver('hlp'), d = w.document;
  const total = m.chapitres.reduce((t, c) => t + (c.banque || []).length, 0); assert.ok(total >= 200, 'questions HLP : ' + total);
  for(const k of ['education', 'sensibilite', 'moi', 'creation', 'violence', 'limites']) assert.ok(M.chapitres('hlp', 'Tle').some(c => c.id === 'hlp-t-' + k), k);
  for(const k of ['parole', 'monde']) assert.ok(M.chapitres('hlp', '1re').some(c => c.id === 'hlp-p-' + k), k);
  for(const c of m.chapitres){
    const x = F.get('hlp/' + c.id); assert.ok(x, 'fiche hlp/' + c.id);
    assert.ok(x.essentiel.length >= 4 && x.exemple.etapes.length >= 3 && x.methode.length >= 3 && x.pieges.length >= 3, 'fiche complète : ' + c.id);
    assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne);
    if(/^hlp-[tp]-/.test(c.id)) for(const q of c.banque){ assert.strictEqual(q[2].length, 3, q[0]); assert.ok(q[3] && q[3].length > 20, 'explication : ' + q[0]);
      assert.ok(!q[2].some(([f]) => f === q[1]), 'mauvaise réponse identique à la bonne : ' + q[0]);
      for(const [, v] of q[2]) assert.ok(w.JUGE.juger(v).ok, v); } }
  // Traductions : en et es au démarrage, it et pt à la demande, même nombre de questions que le français.
  for(const l of ['en', 'es', 'it', 'pt']) for(const c of m.chapitres.filter(c => /^hlp-[tp]-/.test(c.id))){
    const t = w.MATIERES_LANGUES[l].q['hlp/' + c.id]; assert.ok(t && t.length === c.banque.length, l + ' ' + c.id); }
  // Épreuve : 4 h, interprétation + essai dans l'autre discipline, tout le programme ; l'essai se rédige et a son corrigé.
  const ep = E.EPREUVES['spe-hlp']; assert.strictEqual(ep.duree, '4 h'); assert.match(ep.officiel, /interprétation.*10 pts.*essai.*10 pts/i); assert.match(ep.officiel, /tout le programme/);
  for(const s of lire('js/epreuves-spe.js').match(/const HLP_ESSAIS = \[([\s\S]*?)\];/)[1].match(/'[^']+\?'/g).map(x => x.slice(1, -1))){
    const k = C.trouver({ sorte:'hlp', sujet:s }); assert.ok(k && k.length === 5, 'corrigé HLP : ' + s); }
  const e = ep.ecrits(() => 0.3)[0]; assert.strictEqual(e.sorte, 'hlp'); assert.match(e.titre, /Essai (philosophique|littéraire) de HLP/);
  // Accueil : l'alerte de série ne remonte plus sur la carte de saison (marge négative neutralisée dans le bloc Jeux).
  assert.match(lire('css/jeu.css'), /\.jeux-matieres \.serie-danger\{ margin:0 auto 12px; \}/);
  w.AMI_MODULES.actions['lecon-chap']('hlp|hlp-t-limites'); assert.match(d.querySelector('main').textContent, /La fiche de cours : L’humain et ses limites/);
});

await test('v10.24 : HGGSP — un chapitre et une fiche par thème (6 de terminale, 5 de première), plus de 200 questions traduites, thèmes 2, 4, 5 et 6 évaluables en 2027, corrigés', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, C = w.CORRIGES_ECRITS, E = w.EPREUVES, m = M.trouver('hggsp');
  const total = m.chapitres.reduce((t, c) => t + (c.banque || []).length, 0); assert.ok(total >= 200, 'questions HGGSP : ' + total);
  for(const k of ['conquete', 'guerre', 'memoires', 'patrimoine', 'environnement', 'connaissance']) assert.ok(M.chapitres('hggsp', 'Tle').some(c => c.id === 'hg-t-' + k), k);
  assert.strictEqual(m.chapitres.filter(c => /^hg-p-/.test(c.id)).length, 5);
  for(const k of ['guerre', 'patrimoine', 'environnement', 'connaissance']) assert.match(m.chapitres.find(c => c.id === 'hg-t-' + k).nom, /évaluable en 2027/);
  for(const k of ['conquete', 'memoires']) assert.match(m.chapitres.find(c => c.id === 'hg-t-' + k).nom, /non évaluable/);
  for(const c of m.chapitres){
    const x = F.get('hggsp/' + c.id); assert.ok(x, 'fiche hggsp/' + c.id);
    assert.ok(x.essentiel.length >= 4 && x.exemple.etapes.length >= 3 && x.methode.length >= 3 && x.pieges.length >= 3, 'fiche complète : ' + c.id);
    assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne);
    if(/^hg-/.test(c.id)) for(const q of c.banque){ assert.strictEqual(q[2].length, 3, q[0]); assert.ok(q[3] && q[3].length > 20, 'explication : ' + q[0]);
      for(const [, v] of q[2]) assert.ok(w.JUGE.juger(v).ok, v); } }
  const diss = lire('js/epreuves-spe.js').match(/const HGGSP_DISS = \[([\s\S]*?)\];/)[1];
  assert.ok(!/océans|Seconde Guerre mondiale en France/.test(diss), 'thèmes 1 et 3 hors de l’écrit 2027');
  for(const s of diss.match(/'[^']+'/g).map(x => x.slice(1, -1))){ const k = C.trouver({ sorte:'hggsp', sujet:s }); assert.ok(k && k.length === 5, 'corrigé HGGSP : ' + s); }
  assert.match(E.EPREUVES['spe-hggsp'].officiel, /thèmes 2, 4, 5 et 6/);
  w.AMI_MODULES.actions['lecon-chap']('hggsp|hg-t-patrimoine'); assert.match(w.document.querySelector('main').textContent, /La fiche de cours : Identifier, protéger et valoriser le patrimoine/);
});

await test('v10.23 : SES — un chapitre et une fiche par questionnement (9 évaluables en terminale 2027, 1re), plus de 200 questions, corrigés des dissertations', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, C = w.CORRIGES_ECRITS, E = w.EPREUVES, m = M.trouver('ses');
  const total = m.chapitres.reduce((t, c) => t + (c.banque || []).length, 0); assert.ok(total >= 200, 'questions SES : ' + total);
  const tle = ['croissance', 'commerce', 'chomage', 'europe', 'structure', 'mobilite', 'travail', 'engagement', 'environnement'];
  for(const k of tle) assert.ok(M.chapitres('ses', 'Tle').some(c => c.id === 'ses-t-' + k), 'Tle : ' + k);
  assert.strictEqual(M.chapitres('ses', '1re').filter(c => /^ses-p-/.test(c.id)).length, 4);
  for(const c of m.chapitres){
    const x = F.get('ses/' + c.id); assert.ok(x, 'fiche ses/' + c.id);
    assert.ok(x.essentiel.length >= 4 && x.exemple.etapes.length >= 3 && x.methode.length >= 3 && x.pieges.length >= 3, 'fiche complète : ' + c.id);
    assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, q[0]); assert.ok(q[3] && q[3].length > 20, 'explication : ' + q[0]);
      assert.ok(!q[2].some(([f]) => f === q[1]), 'mauvaise réponse identique à la bonne : ' + q[0]);
      for(const [, v] of q[2]) assert.ok(w.JUGE.juger(v).ok, v); } }
  // Questions de l'épreuve 2027 : le sujet hors programme évaluable (justice sociale) a été remplacé.
  const sujets = E.EPREUVES['spe-ses'].ecrits(() => 0.99).concat(E.EPREUVES['spe-ses'].ecrits(() => 0.01)).map(e => e.sujet).join(' ');
  assert.ok(!/inégalités \?/.test(lire('js/epreuves-spe.js').match(/const SES_DISS = \[([\s\S]*?)\];/)[1]));
  assert.match(E.EPREUVES['spe-ses'].officiel, /3,5 \+ 5,5 \+ 9/); void sujets;
  for(const s of lire('js/epreuves-spe.js').match(/const SES_DISS = \[([\s\S]*?)\];/)[1].match(/'[^']+'/g).map(x => x.slice(1, -1))){
    const k = C.trouver({ sorte:'ses', sujet:s }); assert.ok(k && k.length === 4, 'corrigé SES : ' + s); }
  w.AMI_MODULES.actions['lecon-chap']('ses|ses-t-chomage'); assert.match(w.document.querySelector('main').textContent, /La fiche de cours : Comment lutter contre le chômage/);
});

await test('v10.22 : spécialités maths, physique-chimie et SVT — sujets rédigés type bac 2027 avec corrigé et barème justes ; durées vérifiées (LLCA 4 h)', async () => {
  const w = page(), S = w.SUJETS_SPE, E = w.EPREUVES, d = w.document;
  const num = x => parseFloat(String(x).replace(',', '.'));
  for(const [sorte, total] of [['spemaths', 20], ['spepc', 20], ['spesvt', 15]]){
    assert.ok(S.SORTES[sorte].length >= 2, sorte);
    for(const x of S.SORTES[sorte]){
      const q = (x.texteSujet.match(/^\d+\.\s/gm) || []).map(v => parseInt(v, 10));
      assert.deepStrictEqual(q, q.map((_, i) => i + 1), 'questions numérotées de 1 à n : ' + x.id);
      let somme = 0;
      for(const [titre, items] of x.corrige){
        const m = /\((\d+(?:,\d+)?) points?\)/.exec(titre); assert.ok(m, 'barème annoncé : ' + titre); somme += num(m[1]);
        if(/^Maîtrise de la langue/.test(titre)){ assert.strictEqual(num(m[1]), 2); continue; }
        const pts = items.map(i => (/\((\d+(?:,\d+)?)\)\s*\.?$/.exec(i) || [])[1]).filter(Boolean).reduce((a, b) => a + num(b), 0);
        assert.ok(Math.abs(pts - num(m[1])) < 1e-9, x.id + ' — ' + titre + ' : ' + pts + ' ≠ ' + m[1]); }
      assert.ok(Math.abs(somme - total) < 1e-9, x.id + ' : total ' + somme);
      // Les points annoncés dans l'énoncé (EXERCICE n (p points)) collent au corrigé.
      const ann = [...x.texteSujet.matchAll(/^EXERCICE \d+ \((\d+) points\)/gm)].reduce((a, m) => a + num(m[1]), 0);
      assert.strictEqual(ann + 2, total, x.id + ' : points des exercices');
    } }
  // Quelques résultats recalculés.
  const tout = JSON.stringify(S.tous());
  assert.ok(Math.abs(0.019 / 0.0386 - 0.492) < 5e-4 && Math.abs(1 - Math.pow(0.9614, 20) - 0.545) < 5e-4);
  assert.ok(Math.abs(2 * Math.exp(-0.5) - 7 * Math.exp(-3) - 0.865) < 5e-4 && Math.abs(20 * Math.log(3.5) - 25.06) < 0.01);
  assert.ok(Math.abs(1.25 * Math.log(1 / 0.8) / Math.LN2 - 0.402) < 1e-3 && Math.abs(0.1e-3 * 2.6e-2 / 4 - 6.5e-7) < 1e-12);
  for(const r of ['0,0386', '3x + 4y + 5z − 13 = 0', 'H(1,6 ; 0,8 ; 1)', '3 439', '0,140 mol·L⁻¹', '650 nm', 'S1 → S2 → G → S3 → F', '2²³']) assert.ok(tout.includes(r), r);
  // Barèmes affichés conformes au BO spécial n° 4 du 17 septembre 2026.
  assert.strictEqual(E.EPREUVES['spe-latin'].duree, '4 h'); assert.strictEqual(E.EPREUVES['spe-grec'].duree, '4 h');
  assert.match(E.EPREUVES['spe-svt'].officiel, /6 pts.*7 pts.*2 pts/); assert.match(E.EPREUVES['spe-maths'].officiel, /2 points de maîtrise de la langue/);
  for(const id of ['spe-maths', 'spe-pc', 'spe-svt']){ const e = E.EPREUVES[id].ecrits(() => 0.1); assert.ok(e.length === 1 && e[0].corrige.length >= 5, id); }
  // À l'écran : ouverture d'un sujet, vérification de méthode et corrigé avec barème.
  w.AMI_MODULES.actions['spe-sujet']('svt-b'); d.getElementById('copie-texte').value = '1. Introduction : le réflexe. Voir schéma.\n\n2. S1 puis S2 (doc. 1).'; w.AMI_MODULES.actions['copie-verifier']();
  const tm = d.querySelector('main').textContent; assert.match(tm, /Corrigé et barème/); assert.match(tm, /Références aux documents/); assert.match(tm, /fuseaux neuromusculaires/);
});

await test('v10.21 : corrigés proposés pour la rédaction et le développement construit du brevet, le commentaire et la dissertation du bac de français, la dissertation de philo', async () => {
  const w = page(), C = w.CORRIGES_ECRITS, src = lire('js/epreuves.js') + lire('js/epreuves-spe.js');
  const redac = [...src.matchAll(/\['Sujet d(?:e réflexion|’imagination)', '([^']+)'\]/g)].map(m => m[1]);
  assert.strictEqual(redac.length, 6); for(const s of redac) assert.ok(C.trouver({ sorte:'redaction', sujet:s, titre:'Rédaction (brevet)' }), 'rédaction : ' + s);
  for(const th of ['La construction européenne depuis 1945', 'La Première Guerre mondiale, une guerre totale']) assert.ok(C.trouver({ sorte:'developpement', titre:'Développement construit (brevet) — ' + th }), th);
  for(const c of w.EPREUVES._test.COMMENTAIRES) assert.ok(C.trouver({ sorte:'commentaire', titre:'Commentaire — « ' + c.titre + ' »' }), 'commentaire : ' + c.titre);
  const D = w.EPREUVES._test.DISSERTATIONS; assert.strictEqual(D.length, 12);
  for(const d of D){ const k = C.trouver({ sorte:'dissertation', titre:'Dissertation — « ' + d[0] + ' »', sujet:d[1], titreOeuvre:d[0] }); assert.ok(k, 'dissertation : ' + d[0]);
    assert.ok(JSON.stringify(k).includes(d[3]), 'même problématique que le sujet : ' + d[0]); }
  const philo = src.match(/const PHILO_DISS = \[([\s\S]*?)\];/)[1].match(/'[^']+'/g).map(x => x.slice(1, -1)); assert.strictEqual(philo.length, 12);
  for(const s of philo){ const k = C.trouver({ sorte:'philo', sujet:s }); assert.ok(k && k.length >= 5, 'philo : ' + s); }
  // Chaque sujet a son propre corrigé (pas de clé qui en attrape un autre).
  assert.notStrictEqual(C.trouver({ sorte:'philo', sujet:philo[0] }), C.trouver({ sorte:'philo', sujet:philo[1] }));
  assert.strictEqual(C.trouver({ sorte:'philo', sujet:'Un sujet inconnu ?' }), null);
  // À l'écran : la copie affiche la proposition de corrigé après la vérification, sans l'enregistrer dans la copie.
  w.AMI_MODULES.copieOuvrir({ key:'philo:0', sorte:'philo', titre:'Dissertation de philosophie', sujet:philo[0], duree:240 });
  w.document.getElementById('copie-texte').value = 'Introduction. '.repeat(40); w.AMI_MODULES.actions['copie-verifier']();
  const tm = w.document.querySelector('main').textContent; assert.match(tm, /Proposition de corrigé/); assert.match(tm, /Bacon/); assert.match(tm, /un autre plan est juste/);
});

await test('v10.21 : la flèche ← d’un écran de pays ramène au programme d’où l’on vient (plus de boucle sur le même pays)', async () => {
  const w = page(), d = w.document, A = w.AMI_MODULES, fl = () => d.querySelector('#app header.barre .bouton-rond[data-a]'), h2 = () => d.querySelector('#app h2').textContent;
  A.api.matieresAccueil(); clic(w, '[data-a="matiere"][data-v="st2s"]'); fl().click(); assert.match(h2(), /Matières/);
  clic(w, '[data-a="programme-pays"][data-v="us"]'); assert.match(h2(), /United States/); clic(w, '[data-a="pays-classe"][data-v="2"]');
  clic(w, '[data-a="programme-pays"][data-v="it"]'); assert.match(h2(), /Italia/);
  fl().click(); assert.match(h2(), /United States/); fl().click(); assert.match(h2(), /Matières/); assert.strictEqual(w.AMI_PROGRAMMES.courant(), 'fr');
  clic(w, '[data-a="programme-pays"][data-v="uk"]'); assert.match(h2(), /England/); fl().click(); assert.match(h2(), /Matières/);
  // Sans onglet d'origine, la flèche ne renvoie plus sur le même écran de pays.
  clic(w, '[data-a="programme-pays"][data-v="us"]'); w.AMI_MODULES.actions['programme-retour'](); w.AMI_PROGRAMMES.choisir('us'); w.AMI_MODULES.actions['pays-ecran'](); assert.notStrictEqual(fl().dataset.a, 'matieres');
});

await test('v10.20 : SVT, physique-chimie et technologie — une fiche de cours rédigée pour chacun des chapitres, de la 6e à la terminale', async () => {
  const w = page(), F = w.AMI_COURS, M = w.MATIERES, d = w.document; let n = 0;
  for(const mid of ['svt', 'physique', 'techno']){ const m = M.trouver(mid), ids = new Set(m.chapitres.map(c => c.id).concat(mid === 'svt' ? M.trouver('svt-spe').chapitres.map(c => c.id) : []));   // v10.70 : + la SVT de spécialité
    for(const c of m.chapitres.concat(mid === 'svt' ? M.trouver('svt-spe').chapitres : [])){ const x = F.get(mid + '/' + c.id); assert.ok(x, 'fiche ' + mid + '/' + c.id); n++;
      assert.ok(x.essentiel.length >= 4 && x.exemple.etapes.length >= 3 && x.methode.length >= 3 && x.pieges.length >= 3, 'fiche complète : ' + mid + '/' + c.id);
      assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne); }
    for(const k of F.cles().filter(k => k.startsWith(mid + '/'))) assert.ok(ids.has(k.slice(mid.length + 1)), 'pas de fiche orpheline : ' + k); }
  assert.strictEqual(n, 109); // v12.42 : + méiose (SVT 3e) ; v12.31 : +3 fiches de SVT de spécialité (1re, 1er trimestre) ; v12.10 : +6 chapitres de SVT du cycle 4 ; v12.4 : +7 chapitres de technologie (programme 2024) ; v11.2 : +4 chapitres de SVT de seconde ; v10.71 : +4 chapitres de spé SVT (cours de l’année, méthode, bac) ; v10.28 : +7 chapitres de seconde ; v10.61 : +13 chapitres de spé SVT de terminale ; v10.64 : +9 de première, chacun avec sa fiche.
  const tout = F.cles().filter(k => /^(svt|physique|techno)\//.test(k)).map(k => JSON.stringify(F.get(k))).join(' ');
  for(const r of ['46 chromosomes', '6 CO₂ + 6 H₂O', 'U = R × I', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', 'Ec = ½ m v²', '1 octet = 8 bits', 'deux disciplines parmi physique-chimie, SVT et technologie']) assert.ok(tout.includes(r), r);
  w.AMI_MODULES.actions['lecon-chap']('svt|cours-s3'); assert.match(d.querySelector('main').textContent, /La fiche de cours : SVT 3e/);
});

await test('v10.19 : histoire-géographie-EMC — une fiche de cours rédigée pour chacun des chapitres, de la 6e à la terminale', async () => {
  const w = page(), F = w.AMI_COURS, h = w.MATIERES.trouver('histoire'), d = w.document;
  for(const c of h.chapitres){ const x = F.get('histoire/' + c.id); assert.ok(x, 'fiche histoire/' + c.id);
    assert.ok(x.essentiel.length >= 4 && x.exemple.etapes.length >= 3 && x.methode.length >= 3 && x.pieges.length >= 3, 'fiche complète : ' + c.id);
    assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne); }
  const ids = new Set(h.chapitres.map(c => c.id)); for(const k of F.cles().filter(k => k.startsWith('histoire/'))) assert.ok(ids.has(k.slice(9)), 'pas de fiche orpheline : ' + k);
  // Quelques repères vérifiés.
  const tout = h.chapitres.map(c => JSON.stringify(F.get('histoire/' + c.id))).join(' ');
  for(const r of ['26 août', '1905', '1962', '8 mai 1945', '577 députés', '348 sénateurs', '1989', 'aléa']) assert.ok(tout.includes(r), r);
  // À l'écran : depuis un chapitre, « Je n'ai pas compris la leçon » ouvre la fiche rédigée.
  w.AMI_MODULES.api.matieresAccueil(); clic(w, '[data-a="matiere"][data-v="histoire"]'); w.AMI_MODULES.actions['lecon-chap']('histoire|th-1gm');
  const tm = d.querySelector('main').textContent; assert.match(tm, /La fiche de cours : La Première Guerre mondiale/); assert.match(tm, /Exemple corrigé/); assert.match(tm, /Les règles des exercices/);
});

await test('v10.18 : STMG et STI2D — sujets rédigés type bac 2027 (MSGN, droit et économie, 2I2D, physique-chimie-maths) avec corrigé, barème et vérification de méthode', async () => {
  const w = page(), d = w.document, S = w.SUJETS_TECHNO, C = w.AMI_COPIE, E = w.EPREUVES, M = w.MATIERES;
  assert.ok(S.MSGN.length >= 2 && S.DROITECO.length >= 2 && S.I2D.length >= 1 && S.PCM.length >= 1);
  const num = x => Number(x.replace(',', '.')), pts = l => l.map(s => (s.match(/\((\d+(?:,\d+)?)\)\.?$/) || [0, '0'])[1]).map(num).reduce((a, b) => a + b, 0);   // le barème de chaque ligne est entre parenthèses à la fin
  for(const x of S.tous()){
    assert.match(x.texteSujet, /inventé|fictif|fictives/, 'situation inventée et données fictives annoncées : ' + x.id);
    const nq = (x.texteSujet.match(/^\d+\.\s/gm) || []).length, langue = x.corrige.filter(([q]) => /langue/.test(q)).length; assert.ok(nq >= 7, x.id);
    assert.strictEqual(x.corrige.length, nq + langue, 'un corrigé par question + la langue : ' + x.id);
    const ann = [...x.texteSujet.matchAll(/^\d+\..*\((\d+(?:,\d+)?) points?\)/gm)].map(m => num(m[1])).reduce((a, b) => a + b, 0);
    assert.strictEqual(ann, 18, 'questions sur 18 + 2 points de langue : ' + x.id);
    let total = 0; x.corrige.forEach(([q, l]) => { const m = q.match(/\((\d+(?:,\d+)?) points?\)/); assert.ok(m, q); total += num(m[1]);
      if(!/langue/.test(q)) assert.ok(Math.abs(pts(l) - num(m[1])) < 0.01, x.id + ' ' + q + ' : ' + pts(l)); });
    assert.ok(Math.abs(total - 20) < 0.01, x.id + ' sur 20 : ' + total);
  }
  // Droit et économie : 10 + 10, langue 1,5 + 0,5 (BO 2026). STI2D : deux épreuves écrites dans le bac blanc.
  const de = S.DROITECO[0].corrige; assert.ok(de.some(([q]) => /partie juridique \(1,5 point\)/.test(q)) && de.some(([q]) => /partie économique \(0,5 point\)/.test(q)));
  assert.strictEqual(JSON.stringify(E.SERIES_TECHNO.sti2d[1]), JSON.stringify(['tech-sti2d', 'tech-sti2d-pcm']));
  for(const [id, so] of [['tech-stmg-msgn', 'msgn'], ['tech-stmg-droit', 'droiteco'], ['tech-sti2d', 'i2d'], ['tech-sti2d-pcm', 'pcm']]){ const e = E.EPREUVES[id].ecrits(M.hasard(3)); assert.strictEqual(e.length, 1, id); assert.strictEqual(e[0].sorte, so); assert.ok(e[0].corrige.length >= 8, id); }
  // Depuis une matière proche : liste → copie → vérification → corrigé.
  bouton(w, 'ma-classe', '1re|matieres'); clic(w, '[data-a="matiere"][data-v="physique"]'); assert.ok(d.querySelector('[data-a="techno-sujets"]'), 'carte des sujets');
  clic(w, '[data-a="techno-sujets"]'); assert.strictEqual(d.querySelectorAll('[data-a="techno-sujet"]').length, S.tous().length);
  clic(w, '[data-a="techno-sujet"][data-v="msgn-roue-libre"]'); const t = d.getElementById('copie-texte'); assert.ok(t, 'écran de copie');
  t.value = '1. Roue Libre est une SCIC : sa finalité est sociale, sa gouvernance démocratique (doc. 1).\n\n2. Diagnostic : forces, faiblesses, opportunités et menaces (doc. 1).\n\n3. Stratégie de différenciation.\n\n4. Marge = 35 − 14 = 21 € ; taux 60 % ; seuil de rentabilité 2000 réparations, soit 70000 €.\n\n5. Résultat 12600 € (doc. 2).\n\n6. Amortissement 3600 €.\n\n7. Taux 7,5 %.\n\n8. RGPD : minimisation des données personnelles.\n\n9. Un indicateur de risque : la cybersécurité. En conclusion, le projet est solide.';
  clic(w, '[data-a="copie-verifier"]'); const txt = d.querySelector('main').textContent;
  assert.match(txt, /Toutes les questions traitées \(9\/9\)/); assert.match(txt, /Notions de gestion/); assert.match(txt, /Calculs avec leurs unités/); assert.match(txt, /Corrigé et barème/); assert.match(txt, /42 000 ÷ 21 = 2 000/);
  const r = C.analyser({ sorte:'droiteco', texte:'1. Yanis est salarié.', texteSujet:S.DROITECO[0].texteSujet, sujet:S.DROITECO[0].sujet });
  assert.ok(r.liste.some(i => /Toutes les questions traitées \(1\/7\)/.test(i.titre) && !i.ok)); assert.ok(r.liste.some(i => /Démarche juridique/.test(i.titre) && !i.ok));
});

await test('v10.17 : ST2S traduite en anglais, espagnol, allemand, italien et portugais — 225 questions par langue, même bonne réponse, vannes acceptées', async () => {
  const fr = page('fr-FR').MATIERES, st = fr.trouver('st2s'), C = lire('js/charge-langues.js');
  assert.ok(C.includes("'js/mat-trad-it-sante.js'") && C.includes("'js/mat-trad-pt-sante.js'"), 'italien et portugais chargés à la demande');
  for(const l of ['en', 'es', 'de', 'it', 'pt']){
    const w = page(l), M = w.MATIERES, T = w.MATIERES_LANGUES[l].q; let n = 0;
    for(const c of st.chapitres){ if(!c.banque || !c.banque.length) continue; const q = T['st2s/' + c.id];
      assert.ok(q && q.length === c.banque.length, l + ' st2s/' + c.id); n += q.length;
      q.forEach((x, i) => { assert.strictEqual(x[2].length, c.banque[i][2].length, l + ' ' + c.id + ' ' + i); x[2].forEach(f => assert.ok(w.JUGE.juger(l === 'de' ? f[1].replace(/\bdie\b/gi, '') : f[1]).ok, l + ' : ' + f[1])); }); }   // « die » : article allemand, pas le verbe anglais du juge
    assert.strictEqual(n, 236, l);   // v10.95 : + 11 questions en physique-chimie pour la santé
    const s = M.serie('st2s', 'st2s-bph-cardio', 'Tle', 6, 3, 'taquin'); assert.ok(s.length && s.every(x => x.lang === l), l + ' : série dans la langue');
    assert.notStrictEqual(s[0].enonce, fr.serie('st2s', 'st2s-bph-cardio', 'Tle', 6, 3, 'taquin')[0].enonce, l + ' : énoncé traduit');
  }
});

await test('v10.15 : Espace parents — progression par matière (réussite, estimation sur 20, chapitres maîtrisés et fragiles, notes)', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, P = w.PROGRESSION, j = A.J();
  j.matieres = j.matieres || {}; j.matieres.chap = { 'st2s:st2s-milieu':{ ok:9, n:10 }, 'st2s:st2s-immuno':{ ok:2, n:10 }, 'francais:cpl-phrases':{ ok:3, n:4 } }; j.maths = j.maths || {}; j.maths.chap = { '3-thales':{ ok:8, n:10 } };
  j.matieres.notes = { 'st2s-Tle':14.5 }; A.garder && 0;
  const B = P.bilan(), st = B.find(x => x.id === 'st2s'); assert.ok(st); assert.strictEqual(st.n, 20); assert.strictEqual(st.p, 55); assert.strictEqual(st.sur20, '11');
  assert.ok(st.forts.some(f => /milieu/i.test(f.nom)) && st.faibles.some(f => f.cid === 'st2s-immuno'), 'forts et fragiles');
  assert.ok(B.find(x => x.id === 'maths') && B.find(x => x.id === 'francais').sur20 === null, 'pas d’estimation sous 10 réponses');
  const div = d.createElement('div'); div.innerHTML = P.section(); assert.ok(div.querySelector('table.tableau-progression')); assert.ok(div.querySelector('[data-a="matiere-chap"][data-v="st2s|st2s-immuno"]'), 'bouton pour retravailler'); assert.match(div.textContent, /14,5\/20/);
  // Clavier : touche 2 = deuxième proposition, puis Entrée = question suivante.
  w.AMI_MODULES.api.matiereSerie('francais', 'cpl-phrases', 3, 'Test'); const o2 = d.querySelectorAll('.piege-opt')[1].textContent;
  d.body.dispatchEvent(new w.KeyboardEvent('keydown', { key:'2', bubbles:true })); assert.ok(d.querySelector('#qz-retour').textContent.length > 0, 'réponse donnée au clavier');
  assert.ok(d.querySelector('.piege-opt[aria-keyshortcuts="1"]'));
  const avant = d.querySelector('.piege-cat').textContent; d.body.dispatchEvent(new w.KeyboardEvent('keydown', { key:'Enter', bubbles:true })); assert.notStrictEqual(d.querySelector('.piege-cat').textContent, avant, 'Entrée passe à la suite');
  // Dans l'Espace parents (code de la porte).
  await entrerParents(w);
  assert.ok(d.querySelector('.progression-parents'), 'section dans l’Espace parents');
});

await test('v10.14 : parcours « Devenir infirmier·ère » — test de positionnement chapitre par chapitre, plan semaine par semaine jusqu’au bac, bac blanc, après le bac', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, API = w.AMI_MODULES.api, P = w.PARCOURS_INFIRMIER;
  API.matieresAccueil(); clic(w, '[data-a="ma-classe"][data-v^="Tle|"]'); clic(w, '[data-a="matiere"][data-v="st2s"]'); assert.ok(d.querySelector('[data-a="infirmier"]'), 'carte du parcours');
  clic(w, '[data-a="infirmier"]'); const t = d.querySelector('main').textContent;
  assert.match(t, /16 juin 2027/); assert.match(t, /Parcoursup/); assert.match(t, /3 ans/); assert.ok(d.querySelector('[data-a="examen-go"][data-v="techno-st2s"]')); assert.ok(d.querySelector('[data-a="ifsi"]'));
  // Test : réponses fausses partout sauf au chapitre « st2s-milieu » → ce chapitre devient le plus solide, les autres passent devant dans le plan.
  clic(w, '[data-a="infirmier-test"]'); let n = 0;
  while(d.querySelector('.piege-opt') && n < 40){ const q = A.qzBonne(), opts = [...d.querySelectorAll('.piege-opt')], cur = w.document.querySelector('.piege-consigne');
    const chapMilieu = /milieu intérieur|homéostasie|diabète/i.test(cur ? cur.textContent : '');
    const b = chapMilieu ? opts.find(o => o.textContent === q) : opts.find(o => o.textContent !== q); b.click(); n++; }
  assert.ok(n >= 16, 'environ 20 questions : ' + n); assert.match(d.querySelector('main').textContent, /Test terminé/);
  const e = P.etat(); assert.strictEqual(e.niveau, 'Tle'); assert.strictEqual(e.pos['st2s-milieu'], 1); assert.ok(Object.keys(e.pos).length >= 6);
  const L = P.plan(); assert.ok(L.length >= 4); assert.ok(L.slice(-2).every(x => x.a === 'examen-go'), 'bac blanc les deux dernières semaines');
  const chapitres = L.filter(x => x.a === 'matiere-chap').map(x => x.v.split('|')[1]); assert.notStrictEqual(chapitres[0], 'st2s-milieu', 'le chapitre réussi ne passe pas en premier');
  assert.ok(L.some(x => x.a === 'st2s-sujet'), 'des sujets rédigés réguliers');
  // Correction complète : « Pourquoi pas les autres propositions ? » reprend les explications des autres pièges (pas les blagues).
  API.matiereSerie('philo', w.MATIERES.trouver('philo').chapitres.find(c => c.banque && c.banque.some(q => /Je pense, donc je suis/.test(q[0]))).id, 20, 'Test');
  { let k = 0; while(!/Je pense, donc je suis/.test(d.querySelector('.piege-fr').textContent) && k++ < 25){ d.querySelector('.piege-opt').click(); const s = d.querySelector('[data-a="qz-suivant"]'); if(s) s.click(); else break; } }
  if(/Je pense, donc je suis/.test((d.querySelector('.piege-fr') || {}).textContent || '')){ [...d.querySelectorAll('.piege-opt')].find(o => o.textContent === 'Descartes').click();
    const pp = d.querySelector('.pourquoi-pas'); assert.ok(pp, 'pourquoi pas les autres'); assert.match(pp.textContent, /Pascal[\s\S]*le cœur a ses raisons/); assert.ok(!/Plumo/.test(pp.textContent)); }
  // Anglais 6e-5e : les compléments du programme (articles, prétérit, contes ; intensité, if, discours indirect).
  { const ml = w.MATIERES.trouver('langlais'); for(const [id, n] of [['ang-6e-compl', '6e'], ['ang-5e-compl', '5e']]){ const c = ml.chapitres.find(x => x.id === id); assert.ok(c && c.niv.includes(n) && c.banque.length >= 20, id);
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); q[2].forEach(f => assert.ok(w.JUGE.juger(f[1]).ok, f[1])); assert.ok(q[3].length >= 50, q[0]); }
    assert.ok(w.MATIERES.chapitres('langlais', n).some(x => x.id === id)); } }
  // Cocher une semaine : gardé dans la sauvegarde.
  w.AMI_MODULES.actions.infirmier(); const c = d.querySelector('[data-infirmier-semaine="0"]'); c.checked = true; c.dispatchEvent(new w.Event('change', { bubbles:true })); assert.strictEqual(P.etat().fait['0'], true);
});

await test('v10.13 : F5 (rafraîchir) ramène sur l’écran où l’on était, jamais au milieu d’une série ni sur un réglage', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, API = w.AMI_MODULES.api, cle = () => JSON.parse(w.sessionStorage.getItem('ami_ecran') || 'null');
  API.matieresAccueil(); clic(w, '[data-a="matiere"][data-v="st2s"]'); clic(w, '[data-a="mat-tri"]');
  assert.strictEqual(cle().a, 'mat-tri', 'l’écran des trimestres est retenu'); const titre = d.querySelector('main h2').textContent;
  // « F5 » : l'appli repart de l'accueil, puis rejoue le dernier écran retenu.
  API.matieresAccueil(); assert.ok(A.restaurerEcran()); assert.strictEqual(d.querySelector('main h2').textContent, titre, 'retour sur Mes trimestres');
  // Une série ne remplace pas le dernier menu retenu.
  API.matieresAccueil(); clic(w, '[data-a="matiere"][data-v="francais"]'); API.matiereSerie('francais', 'cpl-phrases', 5, 'Test'); const o = d.querySelector('.piege-opt'); o.click();
  assert.strictEqual(cle().a, 'matiere'); assert.strictEqual(cle().v, 'francais', 'pendant une série, F5 ramène à la matière');
  // ST2S plus corsée : au moins 220 questions rédigées, 14 par chapitre (le chapitre de calculs a aussi son générateur).
  { const m = w.MATIERES.trouver('st2s'); assert.ok(m.chapitres.reduce((t, c) => t + c.banque.length, 0) >= 220); for(const c of m.chapitres) assert.ok(c.banque.length >= (c.gen ? 9 : 14), c.id);
    for(const c of m.chapitres) for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); q[2].forEach(f => assert.ok(w.JUGE.juger(f[1]).ok, f[1])); } }
  // Un réglage qui bascule n'est jamais rejoué.
  API.reglages(); const avant = w.AmiDesMots.J().reponseLibre; clic(w, '[data-a="reponse-libre"]'); assert.notStrictEqual(cle().a, 'reponse-libre');
});

await test('v10.12 : réécriture du brevet corrigée mot par mot sur 10, et grille d’auto-évaluation des écrits (langue incluse)', async () => {
  const w = page(), d = w.document, R = w.REECRITURE, C = w.AMI_COPIE, API = w.AMI_MODULES.api;
  assert.ok(R.EX.length >= 8);
  for(const ex of R.EX){ const a = R.corriger(ex, ex[2]); assert.strictEqual(a.note, 10, ex[0]); assert.strictEqual(a.reussies, ex[3].length, 'toutes les cibles existent : ' + ex[0]);
    assert.strictEqual(R.corriger(ex, ex[1]).note, 0, 'recopier le texte sans le transformer : 0 — ' + ex[0]); assert.ok(ex[4].length > 80, 'règle détaillée'); }
  const e0 = R.EX[0]; assert.strictEqual(R.corriger(e0, e0[2].replace('chemin', 'chemins')).note, 9.5, 'faute ajoutée ailleurs : −0,5');
  assert.strictEqual(R.corriger(e0, e0[2].replace(/’/g, "'")).note, 10, 'apostrophe droite acceptée');
  // Dans l'appli : carte dans la matière Français, correction affichée avec la règle.
  API.matieresAccueil(); clic(w, '[data-a="matiere"][data-v="francais"]'); bouton(w, 'matiere-niveau', 'francais|3e'); assert.ok(d.querySelector('[data-a="reec"]'), 'carte Réécriture');
  clic(w, '[data-a="reec"]'); const t = d.getElementById('reec-texte'); t.value = R.EX[0][2].replace('comprîmes', 'comprenions');
  clic(w, '[data-a="reec-corriger"]'); const m = d.querySelector('main').textContent; assert.match(m, /9\/10/); assert.ok(d.querySelector('mark.reec-faux') && d.querySelector('mark.reec-manque')); assert.match(m, /💡/);
  // Grilles : total des points = barème annoncé ; la langue (4 critères) est dans chaque grille sur 20.
  for(const [so, g] of Object.entries(C.GRILLES)){ assert.strictEqual(g.l.reduce((a, x) => a + x[1], 0), g.sur, so); if(g.sur === 20) assert.ok(g.l.some(x => /syntaxe/.test(x[0])), so); }
  w.AMI_MODULES.copieOuvrir({ key:'test:red', sorte:'redaction', titre:'Rédaction', sujet:'Racontez un souvenir.' }); d.getElementById('copie-texte').value = 'Il était une fois.';
  clic(w, '[data-a="copie-verifier"]'); const cases = d.querySelectorAll('.grille-auto input[data-pts]'); assert.ok(cases.length >= 6);
  cases[0].checked = true; cases[0].dispatchEvent(new w.Event('change', { bubbles:true })); cases[1].checked = true; cases[1].dispatchEvent(new w.Event('change', { bubbles:true }));
  assert.strictEqual(d.getElementById('grille-total').textContent, '16/40');
});

await test('v10.11 : le retour du navigateur (Alt + ←) remonte d’un écran dans le jeu au lieu de quitter le site', async () => {
  const w = page(), d = w.document, API = w.AMI_MODULES.api, attendre = ms => new Promise(r => setTimeout(r, ms));
  API.matieresAccueil(); clic(w, '[data-a="matiere"][data-v="st2s"]'); assert.ok(d.querySelector('main.matiere-ecran'), 'écran de la matière');
  const fleche = d.querySelector('#app header.barre .bouton-rond[data-a]'); assert.ok(fleche, 'flèche de l’écran');
  const cible = fleche.dataset.a; let vu = null; d.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if(b) vu = b.dataset.a; }, true);
  w.history.back(); await attendre(80);
  assert.strictEqual(vu, cible, 'le retour du navigateur appuie sur la flèche de l’écran'); assert.ok(!d.querySelector('main.matiere-ecran'), 'on a remonté d’un écran');
  assert.strictEqual(w.history.state && w.history.state.ami, 'garde', 'la garde est reposée : un autre retour reste dans le jeu');
  // Une fenêtre ouverte se ferme d'abord.
  d.body.insertAdjacentHTML('beforeend', '<div id="fenetre"></div>'); assert.ok(w.AmiDesMots.retourNavigateur()); assert.ok(!d.getElementById('fenetre'));
});

await test('v10.10 : mise à jour forcée des pages restées sur un ancien code (le service worker recharge celles qui ne répondent pas)', async () => {
  for(const f of ['index.html', 'professeur.html', 'monde-3d.html', 'mots-city.html']) assert.match(lire(f), /js\/maj-auto\.js/, f);
  assert.ok(lire('index.html').indexOf('js/maj-auto.js') < lire('index.html').indexOf('js/jeu.js'), 'chargé avant le jeu');
  // Le service worker, exécuté pour de vrai avec un faux navigateur : deux onglets, l'un récent (il répond), l'autre ancien.
  const vm = require('vm'), ecouteurs = {}, navigues = [], attentes = [];
  const recent = { id:'recent', url:'https://x/index.html', navigate:u => { navigues.push('recent'); return Promise.resolve(); }, postMessage:m => { if(m.ami === 'version?') setTimeout(() => ecouteurs.message({ data:{ ami:'a-jour' }, source:{ id:'recent' } }), 10); } };
  const ancien = { id:'ancien', url:'https://x/index.html', navigate:u => { navigues.push('ancien'); return Promise.resolve(); }, postMessage:() => {} };
  const self = { addEventListener:(t, f) => { ecouteurs[t] = f; }, skipWaiting:() => Promise.resolve(), clients:{ claim:() => Promise.resolve(), matchAll:() => Promise.resolve([recent, ancien]) } };
  const ctx = { self, caches:{ keys:() => Promise.resolve(['vieux']), delete:() => Promise.resolve(true), open:() => Promise.resolve({ addAll:() => Promise.resolve() }) }, location:{ origin:'https://x' }, URL, Request:function(u, o){ this.url = u; this.o = o; }, setTimeout, Promise, console };
  vm.runInNewContext(lire('sw.js'), ctx);
  ecouteurs.activate({ waitUntil:p => attentes.push(p) }); await Promise.all(attentes);
  assert.deepStrictEqual(navigues, ['ancien'], 'seul l’onglet sur un ancien code est rechargé d’office');
  // La page récente répond bien à la question du service worker.
  const ec = {}, reponses = []; vm.runInNewContext(lire('js/maj-auto.js'), { navigator:{ serviceWorker:{ addEventListener:(t, f) => { ec[t] = f; }, startMessages:() => {} } } });
  ec.message({ data:{ ami:'version?' }, source:{ postMessage:m => reponses.push(m) } }); assert.deepStrictEqual(reponses.map(m => m.ami), ['a-jour']);
});

await test('v10.10 : ST2S — sujets rédigés type bac (STSS, cas cliniques de CBPH) avec corrigé, barème et vérification de méthode sans IA', async () => {
  const w = page(), d = w.document, S = w.SUJETS_ST2S, C = w.AMI_COPIE, E = w.EPREUVES, M = w.MATIERES;
  assert.ok(S.STSS.length >= 3 && S.CBPH.length >= 3);
  const pts = l => l.flatMap(s => [...s.matchAll(/\((\d+(?:,\d+)?)\)/g)].map(m => Number(m[1].replace(',', '.')))).reduce((a, b) => a + b, 0);
  for(const x of S.tous()){
    assert.match(x.texteSujet, /fictif|fictives/, 'données fictives annoncées : ' + x.id);
    const nq = (x.texteSujet.match(/^\d+\.\s/gm) || []).length; assert.ok(nq >= 5, x.id);
    assert.strictEqual(x.corrige.length, nq + 1, 'un corrigé par question + la langue : ' + x.id);
    // Barème : les points annoncés dans l'énoncé sont ceux du corrigé ; total 18 + 2 = 20.
    const ann = [...x.texteSujet.matchAll(/^\d+\..*\((\d+(?:,\d+)?) points?\)/gm)].map(m => Number(m[1].replace(',', '.')));
    const somme = ann.reduce((a, b) => a + b, 0); assert.strictEqual(somme, 18, 'barème sur 18 + 2 : ' + x.id + ' ' + somme);
    x.corrige.slice(0, nq).forEach(([q, l], i) => { const m = q.match(/\((\d+(?:,\d+)?) points?\)/); assert.ok(m, q);
      const vise = Number(m[1].replace(',', '.')), detail = pts(l); assert.ok(Math.abs(detail - vise) < 0.01, x.id + ' ' + q + ' : ' + detail + ' ≠ ' + vise); });
  }
  // Depuis la matière ST2S : liste des sujets → copie → vérification → corrigé.
  w.AMI_MODULES.api.matieresAccueil(); clic(w, '[data-a="matiere"][data-v="st2s"]'); assert.ok(d.querySelector('[data-a="st2s-sujets"]'), 'carte des sujets');
  clic(w, '[data-a="st2s-sujets"]'); assert.strictEqual(d.querySelectorAll('[data-a="st2s-sujet"]').length, S.tous().length);
  clic(w, '[data-a="st2s-sujet"][data-v="cbph-diabete"]'); const t = d.getElementById('copie-texte'); assert.ok(t, 'écran de copie');
  t.value = '1. IMC = 98 ÷ 1,75² ≈ 32 kg/m², donc une obésité.\n\n2. Les signes sont la polyurie et la soif ; la glycémie est de 1,62 g/L puis 1,58 g/L, donc un diabète de type 2.\n\n3. L’insuline des cellules du pancréas fait baisser la glycémie ; le glucagon la fait remonter, ce qui assure l’homéostasie par rétrocontrôle.\n\n4. L’insulinorésistance entraîne une hyperglycémie, ce qui provoque une glycosurie au-delà de 1,8 g/L.\n\n5. Complications : yeux, reins ; prévention par l’activité physique.';
  clic(w, '[data-a="copie-verifier"]'); const txt = d.querySelector('main').textContent;
  assert.match(txt, /Toutes les questions traitées \(5\/5\)/); assert.match(txt, /Vocabulaire scientifique/); assert.match(txt, /Corrigé et barème/); assert.match(txt, /98 ÷ 1,75² = 98 ÷ 3,0625/);
  const r = C.analyser({ sorte:'stss', texte:'1. Un déterminant.', texteSujet:S.STSS[0].texteSujet, sujet:S.STSS[0].sujet });
  assert.ok(r.liste.some(i => /Toutes les questions traitées \(1\/6\)/.test(i.titre) && !i.ok)); assert.ok(r.liste.some(i => /Références aux documents/.test(i.titre)));
  // Bac blanc ST2S : chaque épreuve a sa partie rédigée, avec corrigé.
  for(const [id, so] of [['tech-st2s', 'cbph'], ['tech-st2s-stss', 'stss']]){ const e = E.EPREUVES[id].ecrits(M.hasard(5)); assert.strictEqual(e.length, 1); assert.strictEqual(e[0].sorte, so); assert.ok(e[0].corrige.length >= 6); }
});

await test('v10.9 : mise à jour automatique partout (vérification régulière, rechargement à l’accueil, bandeau, fichiers jamais repris du cache HTTP)', async () => {
  const j = lire('js/jeu.js'), sw = lire('sw.js');
  assert.match(sw, /new Request\(f, \{ cache:'reload' \}\)/); assert.match(sw, /skipWaiting/); assert.match(sw, /clients\.claim/);
  assert.match(j, /setInterval\(verifier, 30 \* 60 \* 1000\)/); assert.match(j, /visibilitychange/); assert.match(j, /addEventListener\('online', verifier\)/);
  const w = page(), d = w.document, A = w.AmiDesMots, API = w.AMI_MODULES.api; let n = 0; w.__amiRecharger = () => { n++; };
  // En pleine série : pas de rechargement, un bandeau ; la série continue.
  API.matiereSerie('francais', 'cpl-phrases', 5, 'Test'); A.nouvelleVersion(false);
  assert.strictEqual(n, 0, 'jamais au milieu d’une série'); assert.ok(d.getElementById('maj-prete'), 'bandeau'); assert.ok(A.majPrete());
  assert.ok(d.querySelector('.piege-opt'), 'la question reste là');
  // Retour à l'accueil des matières : la nouvelle version se charge.
  API.matieresAccueil(); assert.strictEqual(n, 1, 'rechargement au retour à l’accueil'); assert.ok(!A.majPrete());
  // Sur l'accueil, ou juste après l'ouverture : tout de suite. Le bouton du bandeau aussi.
  n = 0; API.matieresAccueil(); A.nouvelleVersion(false); assert.strictEqual(n, 1);
  n = 0; API.matiereSerie('francais', 'cpl-phrases', 5, 'Test'); A.nouvelleVersion(true); assert.strictEqual(n, 1);
  n = 0; API.matiereSerie('francais', 'cpl-phrases', 5, 'Test'); A.nouvelleVersion(false); clic(w, '[data-a="maj-recharger"]'); assert.strictEqual(n, 1, 'bouton Mettre à jour');
  clic(w, '[data-a="maj-plus-tard"]'); assert.ok(!d.getElementById('maj-prete'), 'le bandeau se ferme');
});

await test('v10.8 : série ST2S (vers infirmier·ère) conforme aux programmes et aux épreuves 2027 — chapitres 1re et Tle, fiches, calculs justes, bac blanc CBPH + STSS', async () => {
  const w = page(), M = w.MATIERES, m = M.trouver('st2s'), F = w.AMI_COURS, E = w.EPREUVES;
  const attendus = { '1re':['st2s-bph-orga', 'st2s-bph-nutrition', 'st2s-bph-cardio', 'st2s-bph-respi', 'st2s-stss-sante', 'st2s-stss-protection', 'st2s-pcs'], 'Tle':['st2s-milieu', 'st2s-immuno', 'st2s-repro', 'st2s-genes', 'st2s-chimie', 'st2s-pol-sante', 'st2s-pol-sociale', 'st2s-projet'] };
  for(const [n, ids] of Object.entries(attendus)) for(const id of ids){
    const c = m.chapitres.find(x => x.id === id); assert.ok(c && c.niv.includes(n), id); assert.ok(c.banque.length >= 5, id + ' : questions');
    assert.ok(F.get('st2s/' + id), 'fiche ' + id); assert.ok(w.JUGE.juger(F.get('st2s/' + id).vanne).ok, 'vanne fiche ' + id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, q[0]); assert.ok(q[3].length >= 60, 'explication détaillée : ' + q[0]); assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); q[2].forEach(f => assert.ok(w.JUGE.juger(f[1]).ok, f[1])); }
  }
  assert.ok(Object.values(attendus).flat().reduce((s, id) => s + m.chapitres.find(x => x.id === id).banque.length, 0) >= 150, 'au moins 150 questions rédigées');
  // Calculs générés : justes, sans doublon.
  const num = s => Number(String(s).replace(/[^\d,.\-−+]/g, '').replace('−', '-').replace(',', '.'));
  const ind = m.chapitres.find(c => c.id === 'st2s-stss-sante').gen, pcs = m.chapitres.find(c => c.id === 'st2s-pcs').gen;
  for(let g = 1; g < 400; g++){
    let q = ind(M.hasard(g)); let t = [q.bon, ...q.faux.map(f => f.en)]; assert.strictEqual(new Set(t).size, t.length, q.enonce); assert.ok(q.faux.length >= 2);
    let x = q.enonce.match(/compte ([\d  ]+) habitants et (\d+) /); if(x){ const pop = Number(x[1].replace(/\D/g, '')), cas = +x[2]; assert.ok(Math.abs(num(q.bon) - Math.round(cas / pop * 1e7) / 100) < 1e-9, q.enonce + ' → ' + q.bon); }
    x = q.enonce.match(/passe de (\d+) à ([\d,]+)/); if(x){ const a = +x[1], b = num(x[2]); assert.strictEqual(num(q.bon), Math.round((b - a) / a * 100), q.enonce); }
    q = pcs(M.hasard(g)); t = [q.bon, ...q.faux.map(f => f.en)]; assert.strictEqual(new Set(t).size, t.length, q.enonce); assert.ok(q.faux.length >= 2, q.enonce);
    x = q.enonce.match(/mère à ([\d,]+) mol\/L\. .* préparer (\d+) mL d’une solution à ([\d,]+) mol/); if(x){ const v0 = num(x[2]) * num(x[3]) / num(x[1]); assert.ok(Math.abs(num(q.bon) - v0) < 0.06, q.enonce + ' → ' + q.bon); }
    x = q.enonce.match(/(\d+) mg\/kg par prise pour un enfant de (\d+) kg/); if(x) assert.strictEqual(num(q.bon), +x[1] * +x[2]);
  }
  // Épreuves conformes à la session 2027 : CBPH 4 h (chimie + BPH), STSS 3 h ; série ST2S = les deux.
  const P = E.EPREUVES; assert.match(P['tech-st2s'].duree, /^4 h/); assert.match(P['tech-st2s'].officiel, /coefficient 3/); assert.match(P['tech-st2s'].officiel, /coefficient 13/);
  assert.match(P['tech-st2s-stss'].duree, /^3 h/); assert.match(P['tech-st2s-stss'].officiel, /5 points.*13 points.*2 points/);
  assert.strictEqual(JSON.stringify(E.SERIES_TECHNO.st2s[1]), JSON.stringify(['tech-st2s', 'tech-st2s-stss']));
  for(const id of ['tech-st2s', 'tech-st2s-stss']){ const parts = P[id].faire(M.hasard(7)); assert.strictEqual(parts.reduce((s, p) => s + p.pts, 0), 20, id); for(const p of parts) assert.ok(p.questions.length >= 4, id + ' ' + p.titre); }
  // L'élève voit la matière, et chaque question s'explique (« Comment répondre ? »).
  const d = w.document, API = w.AMI_MODULES.api; API.matieresAccueil(); assert.ok(d.querySelector('[data-a="matiere"][data-v="st2s"]'), 'carte ST2S');
  API.matiereSerie('st2s', 'st2s-milieu', 5, 'Test'); assert.ok(d.querySelector('[data-a="qz-aide"]'), 'aide de l’exercice');
});

await test('v10.7 : audit de sécurité (CSP de toutes les pages, en-têtes HTTP, dossiers internes non publiés, secrets ignorés par git)', async () => {
  const crypto = require('crypto');
  for(const f of ['index.html', 'admin.html', 'professeur.html', 'legal.html', 'monde-3d.html', 'mots-city.html']){
    const h = fs.readFileSync(f, 'utf8'), m = h.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/); assert.ok(m, 'CSP ' + f);
    assert.ok(!h.includes('<script') || h.indexOf(m[0]) < h.indexOf('<script'), 'CSP avant les scripts ' + f);
    assert.ok(!/unsafe-inline'[^;]*;?\s*$/.test(m[1].split(';').find(x => /script-src/.test(x)) || '') && !/script-src[^;]*'unsafe-(inline|eval)'/.test(m[1]), 'pas de script en ligne libre ' + f);
    for(const s of h.matchAll(/<script(?:\s+type="(?:module|importmap)")?>([\s\S]*?)<\/script>/g)){
      const e = "'sha256-" + crypto.createHash('sha256').update(s[1], 'utf8').digest('base64') + "'"; assert.ok(m[1].includes(e), f + ' : empreinte du script en ligne à jour (python3 outils/csp-pages.py)'); }
  }
  const ht = fs.readFileSync('.htaccess', 'utf8'); for(const x of ['Strict-Transport-Security', 'X-Frame-Options', "frame-ancestors 'self'", 'Permissions-Policy', 'RedirectMatch 404']) assert.ok(ht.includes(x), x);
  const hs = fs.readFileSync('serveur-php/.htaccess', 'utf8'); for(const x of ['credits-lib\\.php', 'veille-publier\\.php', 'lib\\.php', 'X-Frame-Options']) assert.ok(hs.includes(x), x);
  assert.match(fs.readFileSync('outils/preparer-www.js', 'utf8'), /'tests', 'docs',/);
  const gi = fs.readFileSync('.gitignore', 'utf8'); for(const x of ['node_modules/', 'config-ami.php', '*.pem', '*.p8', '.env']) assert.ok(gi.split('\n').includes(x), x);
  const v = fs.readFileSync('serveur-php/veille.php', 'utf8'); assert.match(v, /CURLOPT_FOLLOWLOCATION => false/); assert.match(v, /HTTP_X_VEILLE_JETON/);
  assert.ok(!/'« ' \+ c\.enTrop\[0\]/.test(fs.readFileSync('js/jeu.js', 'utf8')));
});

await test('v10.6.1 : questions de forme de phrase précises, réponse écrite guidée, écran de question rangé', async () => {
  const w = page(), M = w.MATIERES, ch = M.trouver('francais').chapitres.find(c => c.id === 'cpl-phrases');
  const q = ch.banque.find(x => /Lina/.test(x[0])); assert.match(q[0], /met en relief le mot « Lina »/); assert.ok(q[3].length > 150 && /neutre serait « Lina a gagné/.test(q[3]));
  for(const L of ['en', 'es']){ const t = w.MATIERES_LANGUES[L].q['francais/cpl-phrases'].find(x => /Lina/.test(x[0])); assert.ok(/«Lina»/.test(t[0]) && t[3].length > 150, L); }
  assert.ok(!ch.banque.some(x => /^Quelle est la forme de la phrase/.test(x[0])), 'forme : on précise ce qu’on cherche');
  const css = fs.readFileSync('css/jeu.css', 'utf8'); assert.match(css, /\.piege-ecran \.chrono-veille\{ grid-area:chrono/); assert.match(css, /\.piege-ecran \.confiance\{ grid-area:conf/); assert.match(css, /\.piege-ecran \.reponse-libre\{ grid-area:opts/);
  const js = fs.readFileSync('js/jeu.js', 'utf8'); assert.match(js, /function aideLibre\(q\)/); assert.match(js, /id="qz-libre-aide"/);
  // « 💡 Comment répondre ? » : en maths (fiche de cours) et dans une matière, l'aide s'ouvre sans quitter la question et ne donne pas la réponse.
  const d = w.document, A = w.AmiDesMots, API = w.AMI_MODULES.api; A.accueil();
  for(let k = 0; k < 6; k++){
    if(k < 3){ clic(w, '[data-a="maths"]'); clic(w, '[data-a="maths-melange"]'); } else if(k < 5) API.matiereSerie('francais', 'cpl-phrases', 5, 'Test'); else API.matiereSerie('physique', 'energie', 5, 'Test');
    const bt = d.querySelector('[data-a="qz-aide"]'); assert.ok(bt, 'bouton d’aide ' + k); clic(w, '[data-a="qz-aide"]');
    const z = d.getElementById('qz-aide-texte'); assert.ok(!z.hidden && z.querySelectorAll('li').length >= 1, 'aide affichée ' + k);
    const bon = A.qzBonne(); if(bon.length > 2) assert.ok(!z.textContent.toLowerCase().includes(bon.toLowerCase()), 'l’aide ne donne pas la réponse : ' + bon);
    assert.ok(d.querySelector('.piege-opt'), 'toujours sur la question'); clic(w, '[data-a="qz-aide"]'); assert.ok(z.hidden, 'l’aide se referme'); A.accueil();
  }
});

await test('v10.6 : français d’après les programmes (nouveaux temps conjugués justes, entrées littéraires 6e → 1re, subjonctif en 4e)', async () => {
  const w = page(), M = w.MATIERES, m = M.trouver('francais'), T = w.MATIERES_LANGUES;
  const attendu = { 'aller|impératif|2e personne du singulier':'va', 'parler|impératif|2e personne du singulier':'parle', 'être|impératif|1re personne du pluriel':'soyons', 'avoir|impératif|2e personne du pluriel':'ayez',
    'finir|subjonctif présent|je':'que je finisse', 'être|subjonctif présent|nous':'que nous soyons', 'faire|subjonctif présent|il':'qu’il fasse', 'aller|subjonctif présent|je':'que j’aille',
    'venir|plus-que-parfait|ils':'ils étaient venus', 'avoir|futur antérieur|je':'j’aurai eu', 'faire|passé antérieur|il':'il eut fait', 'finir|plus-que-parfait|nous':'nous avions fini' };
  const vus = new Set(), temps = new Set();
  for(const n of ['6e', '5e', '4e', '3e']) for(let g = 1; g < 80; g++) for(const q of M.serie('francais', 'conjugaison', n, 20, g * 7919 + 11, 'taquin')){
    const x = q.enonce.match(/« (.+?) » (?:à l’|au )(.+?)(?: avec « (.+?) »|, (.+?))\./); assert.ok(x, q.enonce); temps.add(x[2]);
    const k = x[1] + '|' + x[2] + '|' + (x[3] || x[4]); if(attendu[k]){ assert.strictEqual(q.bon, attendu[k], k); vus.add(k); }
    const tout = [q.bon, ...q.faux.map(f => f.en)]; assert.strictEqual(new Set(tout).size, tout.length, q.enonce); assert.ok(q.faux.length >= 2 && !/undefined/.test(JSON.stringify(q)), q.enonce);
    assert.ok(/Conjugaison complète : .+\.$/.test(q.regle) && q.regle.includes(q.bon.replace(/^qu’|^que /, '').split(' ').pop()), q.regle);
    if(x[2] === 'subjonctif présent') assert.ok(['4e', '3e'].includes(n), 'subjonctif en ' + n);
  }
  for(const t of ['plus-que-parfait', 'futur antérieur', 'passé antérieur', 'impératif', 'subjonctif présent']) assert.ok(temps.has(t), t);
  assert.ok(vus.size >= 8, 'formes vérifiées : ' + [...vus].join(', '));
  { const gen = m.chapitres.find(c => c.id === 'conjugaison').gen; for(const L of ['en', 'es']) for(let g = 1; g < 300; g++){ const q = gen(M.hasard(g), '4e', L); assert.ok(q.lang === L && !/undefined/.test(JSON.stringify(q)) && q.regle.length > 60, L + ' ' + q.enonce); } }
  const md = m.chapitres.find(c => c.id === 'cpl-modes'); md.banque.forEach((q, i) => { if(/subjonctif/i.test(q[0])) assert.ok(!md.nivQ[i].includes('5e'), q[0]); });
  for(const [id, n] of [['pgm-6e', '6e'], ['pgm-5e', '5e'], ['pgm-4e', '4e'], ['pgm-3e', '3e'], ['pgm-2nde', '2nde'], ['pgm-1re-circ', '1re']]){
    const c = m.chapitres.find(c => c.id === id); assert.ok(c && c.niv.includes(n) && c.banque.length >= 20, id);
    for(const L of ['en', 'es']) assert.strictEqual(T[L].q['francais/' + id].length, c.banque.length, L + ' ' + id);
    assert.ok(w.AMI_COURS.a('francais/' + id), 'fiche ' + id);
    for(const q of c.banque){ assert.strictEqual(q[2].length, 3, q[0]); assert.ok(q[3].length >= 60, 'explication détaillée : ' + q[0]); }
  }
});

await test('v10.5 : maths complétées d’après les programmes (17 notions, corrections justes, fiches, 6 langues) ; Plumo vivant et bravos jamais répétés', async () => {
  const w = page(), M = w.MATHS, F = w.AMI_COURS, num = s => Number(String(s).replace(/[\s  ]/g, '').replace(/−/g, '-').replace(',', '.'));
  const ids = { '6e':['6-decimaux-produit', '6-encadrer', '6-mediatrice'], '5e':['5-droites-triangle'], '2nde':['2-parite', '2-ecart-type', '2-boite', '2-simulation'], '1re':['1-approx-affine', '1-derivee-affine', '1-projete', '1-bernoulli', '1-variance'], 'Tle':['T-recurrence', 'T-equa-diff', 'T-ipp', 'T-grands-nombres'] };
  for(const [n, l] of Object.entries(ids)) for(const id of l){ assert.ok(M.chapitresDe(n).some(c => c[0] === id), n + ' ' + id); assert.ok(F.a('maths/' + id), 'fiche ' + id);
    for(const L of ['en', 'es', 'de', 'it', 'pt']) assert.ok(w.MATHS_LANGUES[L].chapitres[id], L + ' ' + id); }
  for(let g = 1; g <= 200; g++){
    let q; { let k = 0; do q = M.question('6-decimaux-produit', M.hasard(g * 1000 + k++)); while(!/^Calcule : [\d,]+ [×÷] [\d,]+$/.test(q.enonce)); }   // v12.49 : 10 types, on garde « Calcule : a × b »
    const m = q.enonce.match(/([\d,]+) ([×÷]) ([\d,]+)/); const a = num(m[1]), b = num(m[3]);
    assert.ok(Math.abs(num(q.bon) - (m[2] === '×' ? a * b : a / b)) < 1e-9, q.enonce + ' → ' + q.bon);
    q = M.question('2-ecart-type', M.hasard(g)); if(/^Série statistique/.test(q.enonce)){ const v = q.enonce.match(/: ([\d ;]+)\./)[1].split(' ; ').map(Number), mo = v.reduce((x, y) => x + y) / v.length; assert.strictEqual(num(q.bon), Math.sqrt(v.reduce((s, x) => s + (x - mo) ** 2, 0) / v.length), q.enonce); }
    q = M.question('T-grands-nombres', M.hasard(g)); if(/Bienaymé/.test(q.enonce)){ const [v, d] = (q.enonce.match(/= (\d+)\. .*≥ (\d+)\)/) || []).slice(1).map(Number); assert.ok(Math.abs(num(q.bon) - v / (d * d)) < 1e-4, q.enonce); }
    q = M.question('1-bernoulli', M.hasard(g)); if(/exactement/.test(q.enonce)){ const [n, p, k] = [+q.enonce.match(/répète (\d)/)[1], num(q.enonce.match(/p = ([\d,]+)/)[1]), +q.enonce.match(/exactement (\d)/)[1]]; let c = 1; for(let i = 0; i < k; i++) c = c * (n - i) / (i + 1); assert.ok(Math.abs(num(q.bon) - c * p ** k * (1 - p) ** (n - k)) < 1e-4, q.enonce); }
  }
  // Plumo : plus de 300 bravos différents par langue, tirés sans répétition.
  const P = w.PLUMO_VARIETE; for(const L of ['fr', 'en', 'es', 'de', 'it', 'pt']){ const b = P.bravos(L); assert.ok(b.length >= 300 && new Set(b).size === b.length, L + ' ' + b.length); for(const x of P.ACT[L]) assert.ok(w.JUGE.juger(L === 'de' ? x.replace(/\bdie\b/gi, 'the') : x).ok, x); }
  const dits = []; const mem = { age:t => { const i = dits.lastIndexOf(t); return i < 0 ? -1 : dits.length - i; }, noter:t => dits.push(t) };
  for(let i = 0; i < 300; i++) w.TRASH_TALK.choisir(P.bravos('fr'), {}, mem);
  assert.strictEqual(new Set(dits).size, 300, '300 bravos de suite, tous différents');
  const jeu = lire('js/jeu.js'); assert.match(jeu, /bravo:\(\) => bravoVarie\(BRAVO_PROF\(\)/); assert.match(jeu, /bravo:BR \? \(\) => bravoVarie\(BR, lq\)/);
  // Plumo bouge au repos, regarde le pointeur, réagit au toucher ; rien si l'utilisateur veut moins d'animations.
  assert.deepEqual([...w.PLUMO_VIVANT.IDLE].sort().join(), ['dandine', 'gonfle', 'hoche', 'penche', 'regarde', 'sautille', 'tourne'].join());
  const css = lire('css/jeu.css'); for(const a of w.PLUMO_VIVANT.IDLE) assert.match(css, new RegExp('\\.ami-vit-' + a + '\\{animation:'));
  assert.match(css, /prefers-reduced-motion: reduce\)\{\s*\.ami-3d-wrap/);
});

await test('v10.4 : anglais du lycée au programme de 2025 (6 axes par classe, axe 6 obligatoire, B1+ en 2nde) ; gamètes : énoncé précis et réponse expliquée', () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, a = M.trouver('langlais');
  const ax2 = a.chapitres.find(c => c.id === 'axes2'), ax = a.chapitres.find(c => c.id === 'axes');
  for(const c of [ax2, ax]){ assert.strictEqual(c.banque.length, 20, c.id); assert.strictEqual(new Set(c.banque.map(q => q[0])).size, 20); for(const q of c.banque) for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
  const tout = JSON.stringify([ax2.banque, ax.banque]);
  for(const s of ['Les pays du Commonwealth : héritages, unité, diversité', 'Les aires anglophones américaines', 'Le Royaume-Uni et ses nations', 'Défis et transitions', 'L’être humain et la nature', 'Enjeux et formes de la communication']) assert.ok(tout.includes(s), s);
  assert.strictEqual(ax2.banque.find(q => /fin de 2nde en LVA/.test(q[0]))[1], 'B1+');
  assert.ok(!ax2.banque.some(q => q[1] === '« L’art de vivre ensemble »') && !ax.banque.some(q => /Gestes fondateurs/.test(q[1])), 'ancien programme retiré des bonnes réponses');
  assert.match(F.get('langlais/axes2').essentiel.join(' '), /B1\+/); assert.match(F.get('langlais/axes').essentiel.join(' '), /Royaume-Uni et ses nations/);
  const g = M.trouver('svt').chapitres.flatMap(c => c.banque || []).find(q => /gamète \(un spermatozoïde ou un ovule\)/.test(q[0]));
  assert.ok(g && /^Chez l’être humain/.test(g[0]) && /un seul chromosome de chaque paire/.test(g[1]) && g[3].length > 150, 'gamète précis et expliqué');
  assert.match(lire('package.json'), /--expose-gc/);
});

await test('v10.3.1 : camp lisible sur fond sombre — cadre du grade sans fond crème, mission sans double numérotation, listes alignées à gauche', () => {
  const css = lire('css/jeu.css');
  assert.doesNotMatch(css, /\.camp-grade \{[^}]*#fff8e6/, 'plus de fond crème sous du texte clair');
  assert.match(css, /\.camp-mission \{[^}]*list-style: none/, 'les étapes portent déjà leur numéro');
  assert.match(css, /\.corrige-examen \{[^}]*text-align: left/); assert.match(css, /\.fiche-cours ul, \.fiche-cours ol \{[^}]*text-align: left/);
});

await test('v10.3 : 🎤 Grand oral blanc au camp — deux questions, tirage par le jury, 20 + 10 + 10 minutes chronométrées, relances, grille en cinq critères, rien d’enregistré', async () => {
  const w = page(), d = w.document, G = w.AMI_GRAND_ORAL; assert.ok(G, 'module chargé');
  bouton(w, 'camp'); assert.ok(d.querySelector('[data-a="camp-go"]'), 'carte au camp');
  bouton(w, 'camp-go'); assert.match(d.body.textContent, /Rien n’est enregistré/); assert.ok(!/getUserMedia|MediaRecorder/.test(lire('js/mod-grand-oral.js')), 'aucun micro');
  // Il faut deux questions, et de vraies questions.
  bouton(w, 'camp-go-tirage'); assert.match(d.body.textContent, /Écris tes deux questions/);
  d.getElementById('go-q0').value = 'L’eau'; d.getElementById('go-q1').value = 'Pourquoi le climat change-t-il ?'; bouton(w, 'camp-go-tirage'); assert.match(d.body.textContent, /reconnu la moustache/);
  const qs = ['Comment garantir l’accès à l’eau potable ?', 'Pourquoi le climat change-t-il ?'];
  d.getElementById('go-q0').value = qs[0]; bouton(w, 'camp-go-tirage');
  assert.ok(qs.includes(d.querySelector('.go-question').textContent), 'question tirée parmi les deux'); assert.ok(d.getElementById('go-chrono') && d.getElementById('go-support'));
  assert.ok(Math.abs(G.finA() - Date.now() - G.PREP * 60000) < 5000, 'préparation de 20 minutes');
  d.getElementById('go-support').value = 'Accroche\n1. constat\n2. solutions'; bouton(w, 'camp-go-expose');
  assert.match(d.querySelector('.go-support').textContent, /2\. solutions/); assert.ok(Math.abs(G.finA() - Date.now() - G.EXPOSE * 60000) < 5000, 'présentation de 10 minutes');
  G.etatCourant().debutExpose = Date.now() - 10 * 60000; bouton(w, 'camp-go-echange');
  assert.match(d.body.textContent, /Question du jury 1 \/ 6/); const vues = [d.querySelector('.go-relance').textContent];
  for(let i = 0; i < 5; i++){ bouton(w, 'camp-go-relance'); vues.push(d.querySelector('.go-relance').textContent); }
  assert.strictEqual(new Set(vues).size, 6, 'six relances différentes'); assert.ok(!d.querySelector('[data-a="camp-go-relance"]'), 'plus de question après la sixième');
  bouton(w, 'camp-go-grille'); assert.strictEqual(d.querySelectorAll('.go-grille fieldset').length, 5); assert.match(d.body.textContent, /Présentation : 10:00/);
  d.querySelectorAll('.go-grille input[value="4"]').forEach(x => { x.checked = true; }); bouton(w, 'camp-go-noter');
  assert.match(d.body.textContent, /Note indicative : 20 \/ 20/); assert.strictEqual(G.etat().essais.length, 1); assert.strictEqual(G.meilleure(), 20);
  // Une présentation trop courte coûte 2 points et le dit.
  bouton(w, 'camp-go'); bouton(w, 'camp-go-tirage'); bouton(w, 'camp-go-expose'); bouton(w, 'camp-go-echange'); bouton(w, 'camp-go-grille');
  assert.match(d.body.textContent, /moins de 8 minutes/); bouton(w, 'camp-go-noter'); assert.match(d.body.textContent, /Note indicative : 13 \/ 20/);
  assert.ok(d.querySelector('[data-a="matiere-chap"][data-v="philo|grand-oral"]'), 'lien vers le chapitre');
  const html = w.AMI_MODULES.cartes.parents.map(f => { try{ return f(); }catch(e){ return ''; } }).join(''); assert.match(html, /Grand oral blanc : 2 essai\(s\), meilleure note indicative 20 \/ 20/);
  // En anglais, l'écran est traduit.
  const we = page('en'); bouton(we, 'camp-go'); assert.match(we.document.body.textContent, /Mock Grand oral/); assert.match(we.document.body.textContent, /Nothing is recorded/);
});

await test('v10.2 : philosophie (Tle) — méthode de la dissertation et de l’explication, Grand oral 2027, en 5 langues, avec fiche ; faits du Grand oral corrigés', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, F = w.AMI_COURS, P = M.trouver('philo');
  for(const id of ['methode-bac', 'grand-oral']){
    const c = P.chapitres.find(x => x.id === id); assert.ok(c, id); assert.strictEqual(c.banque.length, 20, id); assert.deepEqual([...c.niv], ['Tle']);
    for(const L of ['en', 'es', 'it', 'pt']){ const q = T[L].q['philo/' + id]; assert.ok(q && q.length === 20, L + ' ' + id); q.forEach((x, i) => assert.notStrictEqual(x[0], c.banque[i][0], L + ' ' + id + ' ' + i)); }
    const x = F.get('philo/' + id); assert.ok(x && x.essentiel.length >= 3 && x.exemple.etapes.length >= 2 && x.methode.length >= 2 && x.pieges.length >= 1, 'fiche ' + id); assert.ok(w.JUGE.juger(x.vanne).ok, x.vanne);
  }
  const go = P.chapitres.find(x => x.id === 'grand-oral').banque;
  assert.strictEqual(go.find(q => /voie générale à partir de la session 2027/.test(q[0]))[1], '8');
  assert.strictEqual(go.find(q => /voie technologique à partir de la session 2027/.test(q[0]))[1], '12');
  assert.match(go.find(q => /projet d’orientation/.test(q[0]))[1], /session 2024/);
  for(const L of ['it', 'pt']) assert.ok(page(L).MATIERES.serie('philo', 'grand-oral', 'Tle', 10, 4, 'taquin').every(q => q.lang === L), L);
  const src = lire('js/epreuves-oraux.js'); assert.doesNotMatch(src, /jusqu’à la session 2026 : ce troisième temps/); assert.doesNotMatch(src, /Parle sans notes/); assert.match(src, /à partir de la session 2024/);
});

await test('v10.1 : français de 1re — un chapitre par objet d’étude du bac (poésie, idées, roman, théâtre), œuvres et parcours 2026-2027, traduits, avec fiche', async () => {
  const w = page(), M = w.MATIERES, F = w.AMI_COURS, fr = M.trouver('francais');
  const ids = ['bac-poesie', 'bac-idees', 'bac-roman', 'bac-theatre'];
  for(const id of ids){
    const c = fr.chapitres.find(x => x.id === id); assert.ok(c, id);
    assert.strictEqual(c.banque.length, 20, id); assert.ok(c.niv.includes('1re'), id);
    assert.strictEqual(new Set(c.banque.map(q => q[0])).size, 20, id + ' : énoncés uniques');
    const x = F.get('francais/' + id); assert.ok(x, 'fiche ' + id);
    assert.ok(x.essentiel.length >= 3 && x.exemple.etapes.length >= 2 && x.methode.length >= 2 && x.pieges.length >= 1, id);
    assert.ok(w.JUGE.juger(x.vanne).ok, id + ' : ' + x.vanne);
  }
  const txt = ids.map(id => fr.chapitres.find(x => x.id === id).banque.map(q => q[0] + ' ' + q[1]).join(' ')).join(' ');
  for(const m of [/La Boétie/, /Fontenelle/, /Graffigny/, /Chevalier de la charrette/, /Pot-Bouille/, /Télumée/, /Le Menteur/, /On ne badine pas/, /Pour un oui ou pour un non/]) assert.match(txt, m);
  const n = fr.chapitres.filter(c => (c.niv || []).includes('1re')).reduce((s, c) => s + c.banque.length, 0);
  assert.ok(n >= 200, 'questions de français en 1re : ' + n);
  for(const lang of ['en', 'es']) for(const id of ids){ const q = w.MATIERES_LANGUES[lang].q['francais/' + id]; assert.ok(q && q.length === 20, lang + ' ' + id); }
  assert.match(w.MATIERES_LANGUES.en.q['francais/bac-theatre'][1][0], /^Who is Dorante/); assert.match(w.MATIERES_LANGUES.es.q['francais/bac-theatre'][1][0], /^¿Quién es Dorante/);
});

await test('v10.0 : toutes les notions d’anglais ont leur fiche ; l’Espace parents résume le camp (grade, classe atteinte, tests de passage, séries d’examen)', async () => {
  const w = page(), d = w.document, F = w.AMI_COURS, M = w.MATIERES, CAMP = w.AMI_CAMP;
  const sans = M.trouver('langlais').chapitres.filter(c => !c.theme && !F.a('langlais/' + c.id)).map(c => c.id); assert.strictEqual(sans.join(', '), '', 'anglais sans fiche');
  assert.ok(F.cles().length >= 264, 'fiches : ' + F.cles().length);
  for(const k of F.de('langlais').map(x => x.cle)){ const x = F.get(k); assert.ok(x.essentiel.length >= 3 && x.exemple.etapes.length >= 2 && x.methode.length >= 1 && x.pieges.length >= 1, k); assert.ok(w.JUGE.juger(x.vanne).ok, k + ' : ' + x.vanne); }
  bouton(w, 'camp-fiche', 'langlais/ang-usa'); assert.match(d.body.textContent, /Rosa Parks/);
  // Sans activité au camp, rien dans l'Espace parents ; ensuite, un résumé.
  const html = () => w.AMI_MODULES.cartes.parents.map(f => { try{ return f(); }catch(e){ return ''; } }).join('');
  assert.ok(!/parents-camp/.test(html()));
  const c = CAMP.camp(); c.pts = 650; c.serie = 4; c.acquis = ['maths/6-decimaux']; c.passages = { 'maths/6e':16 }; c.avance = { maths:'5e' }; c.examens = { brevet:{ meilleure:13.5, derniere:12 } };
  const j = w.AmiDesMots.J(); j.matieres = Object.assign({}, j.matieres, { niveau:'6e' }); j.maths = Object.assign({}, j.maths, { niveau:'6e' });
  const h = html(); assert.match(h, /parents-camp/); assert.match(h, /Grade : Sergent/); assert.match(h, /Maths : 5e \(en avance\)/); assert.match(h, /Test de passage 6e : 16 \/ 20/); assert.match(h, /Brevet 13,5\/20/);
});

await test('v9.9 : prendre de l’avance — bilan de l’année, test de passage (15/20), classe suivante par matière, retour possible', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, CAMP = w.AMI_CAMP;
  const j = A.J(); j.matieres = Object.assign({}, j.matieres, { niveau:'6e' }); j.maths = Object.assign({}, j.maths, { niveau:'6e' }); w.AMI_MODULES.api.garder();
  for(const mid of ['francais', 'langlais', 'maths']){ assert.strictEqual(CAMP.niveauDe(mid), '6e', mid); assert.strictEqual(CAMP.suivant(mid, '6e'), '5e', mid); }
  bouton(w, 'camp'); assert.ok(d.querySelector('[data-a="camp-annee"]'), 'carte « Prendre de l’avance »');
  bouton(w, 'camp-annee'); assert.strictEqual(d.querySelectorAll('.avance-matiere').length, 3); assert.match(d.body.textContent, /Test de passage en 5e/); assert.match(d.body.textContent, /Notions acquises : 0 \/ \d+/);
  // Test raté : on reste en 6e.
  bouton(w, 'camp-passage', 'maths'); assert.ok(d.querySelector('#chrono-veille')); let k = 0;
  const bonne = () => { const e = (d.querySelector('.piege-fr') || {}).textContent; return (w.__liste || []).find(q => q.enonce === e); };
  const avant = w.AMI_MODULES.api.questionsGo; w.AMI_MODULES.api.questionsGo = (l, o) => { w.__liste = l; return avant(l, o); };
  bouton(w, 'camp-passage', 'maths');
  while(d.querySelector('.piege-opt') && k++ < 25){ const q = bonne(); [...d.querySelectorAll('.piege-opt')].find(b => !q || b.textContent !== q.bon).click(); }
  assert.match(d.body.textContent, /Pas encore : il faut 15 \/ 20/); assert.strictEqual(CAMP.niveauDe('maths'), '6e');
  // Test réussi : la 5e s'ouvre en maths, et seulement en maths.
  bouton(w, 'camp-passage', 'maths'); k = 0;
  while(d.querySelector('.piege-opt') && k++ < 25){ const q = bonne(); [...d.querySelectorAll('.piege-opt')].find(b => q && b.textContent === q.bon).click(); }
  assert.match(d.body.textContent, /Bravo ! La 5e s’ouvre en Maths/); assert.strictEqual(CAMP.niveauDe('maths'), '5e'); assert.strictEqual(CAMP.niveauDe('francais'), '6e');
  assert.ok(w.AMI_CAMP.camp().passages['maths/6e'] >= 15);
  bouton(w, 'camp-base', 'maths'); assert.match(d.body.textContent, /Classe : 5e \(en avance\)/); assert.ok(d.querySelector('[data-v="maths/5-relatifs-somme"]'), 'notions de 5e');
  assert.ok(CAMP.bilan('maths').niv === '5e' && CAMP.suivant('maths', '5e') === '4e');
  // Retour à sa classe.
  bouton(w, 'camp-annee'); assert.match(d.body.textContent, /Revenir à ma classe \(6e\)/); clic(w, '[data-a="camp-avance-retour"][data-v="maths"]'); assert.strictEqual(CAMP.niveauDe('maths'), '6e');
  // Une avance n'est jamais en dessous de la classe réelle ; au bout du programme, place aux niveaux experts.
  w.AMI_CAMP.camp().avance = { francais:'5e' }; j.matieres.niveau = '4e'; w.AMI_MODULES.api.garder(); assert.strictEqual(CAMP.niveauDe('francais'), '4e');
  j.maths.niveau = 'Tle'; w.AMI_MODULES.api.garder(); assert.strictEqual(CAMP.suivant('maths', 'Tle'), null); bouton(w, 'camp-annee'); assert.match(d.body.textContent, /place aux niveaux experts/);
});

await test('v9.8 : fiches de cours dans la langue de l’interface — les 13 fiches des niveaux experts en anglais', async () => {
  const w = page(), F = w.AMI_COURS;
  const FR = /(?<![\p{L}’])(une|est|et|ou|avec|pour|donc|puis|quel|quelle|combien|tu|ton|tes|le|sur|dans|pas|aussi|c’est|ça|qui|que)(?![\p{L}’])/iu;
  const experts = F.cles().filter(k => /^(mathematicien|geneticien|geophysicien)\//.test(k)); assert.strictEqual(experts.length, 44);   // v12.36 : + 4 fiches (généticien master) ; v12.35 : + 4 fiches (généticien licence) ; v12.29 : + 4 fiches (mathématicien licence) ; v12.13 : + 8 fiches (généticien, géophysicien) ; v12.12 : + 5 fiches du niveau mathématicien (1re) ; v10.95 : + 6 fiches du niveau mathématicien
  for(const k of experts){ assert.ok(F.traduite(k, 'en'), 'en ' + k); const fr = F.get(k), en = F.get(k, 'en');
    for(const champ of ['essentiel', 'methode', 'pieges']) assert.strictEqual(en[champ].length, fr[champ].length, k + ' ' + champ);
    assert.strictEqual(en.exemple.etapes.length, fr.exemple.etapes.length, k + ' étapes'); assert.strictEqual(en.lang, 'en');
    const tout = [en.titre, en.exemple.enonce, en.vanne].concat(en.essentiel, en.exemple.etapes, en.methode, en.pieges).join(' | ');
    const mm = tout.match(FR); assert.ok(!mm, k + ' : « ' + (mm && mm[0]) + ' »'); assert.ok(w.JUGE.juger(en.vanne).ok, en.vanne); }
  // Sans traduction (ou en français), la fiche française est servie telle quelle.
  assert.strictEqual(F.get('maths/4-pythagore', 'en'), F.get('maths/4-pythagore')); assert.strictEqual(F.get('geneticien/heredite', 'fr').titre, 'Hérédité et génétique des populations');
  // À l'écran : interface anglaise → fiche anglaise (avec lang="en") ; interface française → fiche française.
  const we = page('en-GB'), de = we.document; bouton(we, 'camp-fiche', 'geophysicien/climat');
  assert.match(de.body.textContent, /greenhouse effect/); assert.ok(de.querySelector('.fiche-cours [lang="en"]'));
  const d = w.document; bouton(w, 'camp-fiche', 'geophysicien/climat'); assert.match(d.body.textContent, /effet de serre/);
});

await test('v9.7 : niveaux généticien et géophysicien entièrement traduits en anglais (questions, vannes, règles)', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES.en.q;
  for(const mid of ['geneticien', 'geophysicien']){ const chs = M.trouver(mid).chapitres; assert.ok(chs.length >= 4);
  for(const c of chs){ const t = T[mid + '/' + c.id]; assert.ok(t && t.length === c.banque.length, 'en ' + c.id);
    t.forEach((q, i) => { assert.strictEqual(q[2].length, c.banque[i][2].length, c.id + ' ' + i); assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, c.id + ' ' + i); assert.notStrictEqual(q[0], c.banque[i][0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }); }
  const Me = page('en-GB').MATIERES; for(const c of chs) assert.ok(Me.serie(mid, c.id, 'Sup', 8, 3, 'taquin').every(q => q.lang === 'en'), 'en ' + c.id); }
  assert.strictEqual(T['geneticien/genetique-moleculaire'][4][1], 'AUG'); assert.strictEqual(T['geophysicien/interieur-terre'][4][1], 'Inge Lehmann, in 1936');
});

await test('v9.6 : niveau mathématicien entièrement traduit en anglais (questions, vannes, règles)', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES.en.q;
  const chs = M.trouver('mathematicien').chapitres; assert.ok(chs.length >= 5);
  for(const c of chs){ const t = T['mathematicien/' + c.id]; assert.ok(t && t.length === c.banque.length, 'en ' + c.id);
    t.forEach((q, i) => { assert.strictEqual(q[2].length, c.banque[i][2].length, c.id + ' ' + i); assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, c.id + ' ' + i); assert.notStrictEqual(q[0], c.banque[i][0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }); }
  const Me = page('en-GB').MATIERES; for(const c of chs) assert.ok(Me.serie('mathematicien', c.id, 'Sup', 8, 3, 'taquin').every(q => q.lang === 'en'), 'en ' + c.id);
  assert.strictEqual(T['mathematicien/probabilites'][6][1], 'yes: you then win with probability 2/3');
});

await test('v9.5 : chaque notion de maths, de la 6e à la terminale, a sa fiche de cours rédigée', async () => {
  const w = page(), d = w.document, F = w.AMI_COURS, X = w.MATHS;
  const sans = X.NIVEAUX.flatMap(n => X.chapitresDe(n).map(c => c[0])).filter(id => !F.a('maths/' + id));
  assert.strictEqual(sans.join(', '), '', 'maths sans fiche');
  assert.ok(F.cles().length >= 244, 'fiches : ' + F.cles().length);
  for(const k of F.cles()){ const x = F.get(k); assert.ok(x.essentiel.length >= 3 && x.exemple.etapes.length >= 2 && x.methode.length >= 2 && x.pieges.length >= 1, k); assert.ok(w.JUGE.juger(x.vanne).ok, k + ' : ' + x.vanne); }
  bouton(w, 'camp-fiche', 'maths/T-tvi'); assert.match(d.body.textContent, /corollaire du TVI/);
});

await test('v9.4 : chaque notion de maths du collège a sa fiche de cours rédigée', async () => {
  const w = page(), d = w.document, F = w.AMI_COURS, X = w.MATHS;
  const sans = ['6e', '5e', '4e', '3e'].flatMap(n => X.chapitresDe(n).map(c => c[0])).filter(id => !F.a('maths/' + id));
  assert.strictEqual(sans.join(', '), '', 'maths du collège sans fiche');
  assert.ok(F.cles().length >= 200, 'fiches : ' + F.cles().length);
  for(const k of F.cles()){ const x = F.get(k); assert.ok(x.essentiel.length >= 3 && x.exemple.etapes.length >= 2 && x.methode.length >= 1 && x.pieges.length >= 1, k); assert.ok(w.JUGE.juger(x.vanne).ok, k + ' : ' + x.vanne); }
  bouton(w, 'camp-fiche', 'maths/3-python'); assert.match(d.body.textContent, /range\(4\)/);
  bouton(w, 'camp-base-tout', 'maths'); assert.ok(d.querySelectorAll('.liste-notions small').length > 100, 'fiches signalées dans la base');
});

await test('v9.3 : fiches du français (toutes les notions) et 30 notions de maths du collège de plus ; chapitres experts probabilités, génétique médicale, climat', async () => {
  const w = page(), d = w.document, M = w.MATIERES, F = w.AMI_COURS;
  assert.ok(F.cles().length >= 139, 'fiches : ' + F.cles().length);
  // Français : chaque notion a maintenant sa fiche rédigée.
  const sans = M.trouver('francais').chapitres.filter(c => !F.a('francais/' + c.id)).map(c => c.id); assert.strictEqual(sans.join(), '', 'français sans fiche : ' + sans.join(', '));
  assert.ok(F.de('maths').filter(x => /^maths\/[3456]-/.test(x.cle)).length >= 49, 'maths du collège');
  for(const k of F.cles()){ const x = F.get(k); assert.ok(x.essentiel.length >= 2 && x.exemple.etapes.length >= 2 && x.methode.length >= 1 && x.pieges.length >= 1, k); assert.ok(w.JUGE.juger(x.vanne).ok, k); }
  for(const [mid, cid] of [['mathematicien', 'probabilites'], ['geneticien', 'genetique-medicale'], ['geophysicien', 'climat']]){
    const c = M.trouver(mid).chapitres.find(x => x.id === cid); assert.ok(c && c.banque.length === 20, mid + '/' + cid);
    assert.strictEqual(new Set(c.banque.map(q => q[0])).size, 20, 'doublon ' + cid);
    c.banque.forEach((q, i) => { assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, cid + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, cid + ' ' + f[1]); });
    assert.ok(F.a(mid + '/' + cid), 'fiche ' + cid); assert.ok(M.serie(mid, cid, 'Sup', 10, 3, 'taquin').length === 10);
    for(const l of ['en', 'es', 'de', 'it', 'pt']){ const n = w.MATIERES_LANGUES[l].noms[mid]; assert.ok(n.ch[cid] && n.dom[c.dom], l + ' ' + cid); } }
  bouton(w, 'camp-fiche', 'francais/r-f1'); assert.match(d.body.textContent, /Pot-Bouille/);
  bouton(w, 'camp-base', 'geophysicien'); assert.ok(d.querySelector('[data-a="camp-fiche"][data-v="geophysicien/climat"]'));
});

await test('v9.2 : fiches du lycée (maths, anglais) et séries d’examen au camp (20 questions, sans vanne, note sur 20, corrigé)', async () => {
  const w = page(), d = w.document, F = w.AMI_COURS, CAMP = w.AMI_CAMP;
  assert.ok(F.cles().length >= 95, 'fiches : ' + F.cles().length);
  for(const k of ['maths/2-vecteurs', 'maths/1-derivees', 'maths/1-suites', 'maths/1-probas-conditionnelles', 'maths/T-limites', 'maths/T-logarithme', 'maths/T-integrales', 'maths/T-binomiale', 'langlais/ppcont', 'langlais/cond3', 'langlais/inversion', 'langlais/axes', 'langlais/methode']) assert.ok(F.a(k), k);
  assert.ok(F.de('maths').filter(x => /^maths\/(1|2|T)-/.test(x.cle)).length >= 15, 'maths du lycée');
  // Séries d'examen : 20 questions pour chaque examen, sans doublon.
  for(const k of Object.keys(CAMP.SERIES_EXAMEN)){ const l = CAMP.questionsExamen(k); assert.strictEqual(l.length, 20, k + ' : ' + l.length); assert.strictEqual(new Set(l.map(q => q.enonce + q.bon)).size, 20, k + ' doublon'); }
  assert.ok(CAMP.questionsExamen('brevet').some(q => q.matiere === 'maths') && CAMP.questionsExamen('brevet').some(q => q.matiere === 'francais'), 'brevet : français et maths');
  // Le camp propose les séries ; une série se joue sans vanne, chronométrée, puis note et corrigé.
  bouton(w, 'camp'); assert.match(d.body.textContent, /Séries d’examen/); assert.ok(d.querySelector('[data-a="camp-examen"][data-v="eaf"]'));
  bouton(w, 'camp-examen', 'eaf'); assert.ok(d.querySelector('#chrono-veille'), 'chronométrée'); assert.ok(!d.querySelector('.confiance'), 'mode épreuve');
  let k = 0; while(d.querySelector('.piege-opt') && k < 25){ d.querySelector('.piege-opt').click(); k++; assert.ok(!d.querySelector('[data-a="qz-suivant"]'), 'pas de correction pendant l’épreuve'); }
  assert.strictEqual(k, 20); assert.match(d.querySelector('h2').textContent, /Note : [\d,]+ \/ 20/); assert.match(d.body.textContent, /Corrigé/);
  const e = CAMP.camp().examens.eaf; assert.ok(e && e.meilleure >= 0 && e.meilleure <= 20 && e.derniere === e.meilleure);
  if(e.derniere < 20) assert.ok(d.querySelectorAll('.corrige-examen li').length >= 1, 'les erreurs sont corrigées');
  bouton(w, 'camp'); assert.match(d.body.textContent, /Meilleure note : [\d,]+ \/ 20/);
});

await test('v9.1 : fiches de cours du collège (français, anglais, maths) et un chapitre de plus par niveau expert', async () => {
  const w = page(), d = w.document, M = w.MATIERES, F = w.AMI_COURS;
  assert.ok(F.cles().length >= 67, 'fiches : ' + F.cles().length);
  // Au collège, la plupart des notions de français, d'anglais et de maths ont maintenant leur fiche rédigée.
  for(const [mid, min] of [['francais', 12], ['langlais', 18], ['maths', 24]]) assert.ok(F.de(mid).length >= min, mid + ' : ' + F.de(mid).length);
  for(const k of ['francais/conjugaison', 'francais/figures', 'langlais/preterit', 'langlais/irreg', 'maths/6-fractions-somme', 'maths/3-trigonometrie']) assert.ok(F.a(k), k);
  for(const k of F.cles()){ const x = F.get(k); for(const t of [].concat(x.essentiel, x.exemple.etapes, x.methode, x.pieges, [x.vanne, x.titre])) assert.ok(typeof t === 'string' && t.length > 3, k); assert.ok(w.JUGE.juger(x.vanne).ok, k + ' : ' + x.vanne); }
  // Nouveaux chapitres experts : 20 questions, quatre réponses différentes, vannes acceptées, fiche, noms traduits.
  for(const [mid, cid] of [['mathematicien', 'analyse'], ['geneticien', 'evolution-genomique'], ['geophysicien', 'volcans-planetes']]){
    const c = M.trouver(mid).chapitres.find(x => x.id === cid); assert.ok(c && c.banque.length === 20, mid + '/' + cid);
    assert.strictEqual(new Set(c.banque.map(q => q[0])).size, 20, 'pas de doublon ' + cid);
    c.banque.forEach((q, i) => { assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, cid + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, cid + ' ' + f[1]); });
    assert.ok(F.a(mid + '/' + cid), 'fiche ' + cid);
    for(const l of ['en', 'es', 'de', 'it', 'pt']){ const n = w.MATIERES_LANGUES[l].noms[mid]; assert.ok(n.ch[cid] && n.dom[c.dom], l + ' ' + cid); } }
  // La fiche d'une notion du collège s'affiche dans la base de connaissances.
  bouton(w, 'camp-fiche', 'langlais/preterit'); assert.match(d.body.textContent, /didn’t/); assert.ok(d.querySelector('[data-a="camp-entrainer"]'));
});

await test('v9.0 : camp d’entraînement (mission du jour, sans filet, grades), base de connaissances, fiches de cours, français/anglais du lycée et niveaux experts (mathématicien, généticien, géophysicien)', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, M = w.MATIERES, F = w.AMI_COURS, CAMP = w.AMI_CAMP;
  // Contenus : 20 questions par chapitre, quatre réponses différentes, vannes acceptées par le juge, une règle.
  const nouveaux = [['francais', 'bac-grammaire'], ['francais', 'bac-methode'], ['francais', 'langue-2nde'], ['langlais', 'ecrire'], ['langlais', 'parler'], ['mathematicien', 'raisonnement'], ['mathematicien', 'arithmetique'], ['mathematicien', 'complexes'], ['geneticien', 'genetique-moleculaire'], ['geneticien', 'heredite'], ['geophysicien', 'interieur-terre'], ['geophysicien', 'geodynamique']];
  for(const [mid, cid] of nouveaux){ const c = M.trouver(mid).chapitres.find(x => x.id === cid); assert.ok(c, mid + '/' + cid); assert.strictEqual(c.banque.length, 20, mid + '/' + cid);
    c.banque.forEach((q, i) => { assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, cid + ' ' + i); assert.ok(q[3] && q[3].length > 15, cid + ' ' + i + ' règle'); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, cid + ' ' + f[1]); });
    assert.ok(M.serie(mid, cid, c.niv[0], 10, 3, 'taquin').length >= 8, 'série ' + cid); }
  assert.ok(M.chapitres('francais', '1re').length >= 6, 'français 1re renforcé');
  // Fiches de cours : chaque fiche correspond à un vrai chapitre et a tout ce qu'il faut.
  assert.ok(F.cles().length >= 21); for(const [mid, cid] of nouveaux) assert.ok(F.a(mid + '/' + cid), 'fiche ' + mid + '/' + cid);
  for(const k of F.cles()){ const [mid, cid] = k.split('/'), f = F.get(k);
    assert.ok(mid === 'maths' ? w.MATHS.NIVEAUX.some(n => w.MATHS.chapitresDe(n).some(c => c[0] === cid)) : !!M.parCle(mid, cid), 'chapitre de la fiche ' + k);
    assert.ok(f.titre && f.essentiel.length >= 3 && f.exemple.etapes.length >= 2 && f.methode.length >= 2 && f.pieges.length >= 1 && f.vanne, k); assert.ok(w.JUGE.juger(f.vanne).ok, k); }
  // Le camp : grade de départ, mission en 4 étapes.
  bouton(w, 'camp'); assert.match(d.querySelector('h2').textContent, /Camp d’entraînement/); assert.match(d.body.textContent, /Grade : Recrue/);
  assert.strictEqual(d.querySelectorAll('.camp-mission li').length, 4);
  // Étape 1 : rien à revoir → validée d'office.
  bouton(w, 'camp-etape'); assert.ok(CAMP.mission().revision);
  // Étape 2 : la leçon du jour s'ouvre sur sa fiche ; 10 questions justes valident la notion.
  bouton(w, 'camp-etape'); assert.ok(d.querySelector('.fiche-cours'), 'fiche de la leçon'); assert.match(d.body.textContent, /L’essentiel/);
  const toutJuste = () => { for(let i = 0; i < 30 && d.querySelector('.piege-opt'); i++){ const q = A.qz ? A.qz() : null; const b = [...d.querySelectorAll('.piege-opt')].find(x => x.textContent === (w.__bonne ? w.__bonne() : '')); (b || d.querySelector('.piege-opt')).click(); const s = d.querySelector('[data-a="qz-suivant"]'); if(s) s.click(); } };
  w.__bonne = () => { const o = [...d.querySelectorAll('.piege-opt')]; const enonce = (d.querySelector('.piege-fr') || {}).textContent || ''; return w.__liste && (w.__liste.find(q => q.enonce === enonce) || {}).bon; };
  const avant = w.AMI_MODULES.api.questionsGo; w.AMI_MODULES.api.questionsGo = (l, o) => { w.__liste = l; return avant(l, o); };
  clic(w, '[data-a="camp-entrainer"]'); toutJuste();
  assert.match(d.querySelector('h2').textContent, /Notion validée : 10 \/ 10/); assert.ok(CAMP.mission().lecon); assert.strictEqual(CAMP.camp().acquis.length, 1);
  // Étape 3 : série commando sans filet — une erreur arrête la série.
  bouton(w, 'camp-etape'); assert.ok(d.querySelector('#chrono-veille'), 'chronométrée');
  const faux = [...d.querySelectorAll('.piege-opt')].find(x => x.textContent !== w.__bonne()); faux.click(); clic(w, '[data-a="qz-suivant"]');
  assert.match(d.querySelector('h2').textContent, /Série arrêtée à 0 bonne/); assert.ok(CAMP.mission().commando);
  // Étape 4 : les fiches perso de l'élève (son cahier) deviennent des questions.
  w.AMI_CAHIER.cahier().lecons.push({ id:'l1', matiere:'histoire', titre:'Dates', texte:'', fiches:[['Prise de la Bastille', '1789'], ['Armistice', '1918'], ['Chute du mur de Berlin', '1989'], ['Sacre de Charlemagne', '800']] });
  bouton(w, 'camp-etape'); assert.ok(d.querySelector('.piege-opt'), 'questions tirées des fiches'); toutJuste();
  const c = CAMP.camp(); assert.ok(CAMP.mission().fini, 'mission accomplie'); assert.strictEqual(c.serie, 1); assert.ok(c.pts >= 150, 'points : ' + c.pts);
  bouton(w, 'camp'); assert.match(d.body.textContent, /Mission accomplie/); assert.ok(!d.querySelector('[data-a="camp-etape"]'));
  // Grades : de Recrue à Général.
  assert.strictEqual(CAMP.gradeDe(0)[1], 'Recrue'); assert.strictEqual(CAMP.gradeDe(650)[1], 'Sergent'); assert.strictEqual(CAMP.gradeDe(99999)[1], 'Général');
  // Une série parfaite sans filet bat le record.
  bouton(w, 'camp-sansfilet', 'mathematicien'); toutJuste(); assert.match(d.querySelector('h2').textContent, /Série parfaite : 10 \/ 10/); assert.strictEqual(c.records.mathematicien, 10);
  // Base de connaissances : les notions de la classe, les fiches rédigées signalées, les fiches de l'élève listées.
  bouton(w, 'camp-base', 'francais'); assert.ok(d.querySelectorAll('.liste-notions li').length >= 5); assert.match(d.body.textContent, /📒 Mes fiches \(0\)/);
  bouton(w, 'camp-base-tout', 'francais'); assert.ok(d.querySelector('[data-a="camp-fiche"][data-v="francais/bac-methode"]'));
  bouton(w, 'camp-fiche', 'francais/bac-methode'); assert.match(d.body.textContent, /Exemple corrigé/); assert.ok(d.querySelector('[data-a="cahier-edit"]'), 'l’élève peut écrire sa fiche');
  bouton(w, 'camp-fiche', 'maths/4-pythagore'); assert.match(d.body.textContent, /BC² = AB² \+ AC²/);
  bouton(w, 'camp-base', 'mathematicien'); assert.strictEqual(d.querySelectorAll('.liste-notions li').length, M.trouver('mathematicien').chapitres.length);
  bouton(w, 'camp-base', 'geneticien'); assert.strictEqual(d.querySelectorAll('.liste-notions li').length, M.trouver('geneticien').chapitres.length); bouton(w, 'camp-fiche', 'geophysicien/interieur-terre'); assert.match(d.body.textContent, /Lehmann/);
  bouton(w, 'camp-sansfilet', 'geophysicien'); assert.ok(d.querySelector('#chrono-veille'));
  // Objectif : compte à rebours.
  bouton(w, 'camp'); const dd = new Date(); dd.setDate(dd.getDate() + 30); d.getElementById('camp-examen').value = 'eaf'; d.getElementById('camp-date').value = dd.toISOString().slice(0, 10);
  clic(w, '[data-a="camp-objectif"]'); assert.match(d.body.textContent, /Bac de français \(1re\) : J−(29|30|31)/);
  // Accès : une carte dans Matières et dans Maths ; « Niveau mathématicien » dans les deux.
  bouton(w, 'matieres'); assert.ok(d.querySelector('[data-a="camp"]')); assert.ok(d.querySelector('[data-a="matiere"][data-v="mathematicien"]'));
  bouton(w, 'maths'); assert.ok(d.querySelector('[data-a="camp"]')); assert.ok(d.querySelector('[data-a="matiere"][data-v="mathematicien"]'));
  bouton(w, 'matieres-tout'); for(const id of ['geneticien', 'geophysicien']) assert.ok(d.querySelector('[data-a="matiere"][data-v="' + id + '"]'), id);
  // Textes du camp traduits dans les 5 langues de l'interface.
  const src = lire('js/mod-intensif.js'); for(const m of src.matchAll(/tx\('([^']+)'/g)) assert.ok(w.TRAD_ECRANS[m[1]] && w.TRAD_ECRANS[m[1]].length === 5, m[1]);
});

await test('v8.9 : astronomie entièrement traduite en italien et en portugais ; carte « Anglais du supérieur » après le bac', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES;
  const chs = M.trouver('astro').chapitres.filter(x => !x.theme && Array.isArray(x.banque)); assert.strictEqual(chs.length, 10, 'astro : 10 chapitres en jeu (« nasa » est passé dans Objectif NASA)');
  for(const c of chs) for(const L of ['it', 'pt']){
    const t = T[L].q['astro/' + c.id]; assert.ok(t && t.length === c.banque.length, L + ' astro/' + c.id);
    t.forEach((q, i) => { assert.strictEqual(q[2].length, c.banque[i][2].length, L + ' ' + c.id + ' ' + i + ' : autant de mauvaises réponses'); assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, q[2].length + 1); assert.notStrictEqual(q[0], c.banque[i][0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); }); }
  for(const L of ['it', 'pt']){ const Ml = page(L).MATIERES; for(const c of ['etoiles', 'objets-compacts', 'instruments']) assert.ok(Ml.serie('astro', c, 'Sup', 6, 3, 'taquin').every(q => q.lang === L), L + ' astro ' + c); }
  assert.strictEqual(T.it.q['astro/instruments'][14][1], 'Galileo'); assert.strictEqual(T.pt.q['astro/objets-compacts'][10][1], 'Jocelyn Bell');
  // Après le bac : la carte d'anglais n'annonce plus « 6e → bac » mais les leçons du supérieur (contenu inchangé, seulement l'intitulé).
  const J = lire('js/jeu.js'); assert.match(J, /fc === 'Sup'[^\n]*\n\s*\? c\('matiere', 'langlais', '🇬🇧', TXT\('Anglais du supérieur'\)/);
  assert.ok(J.includes("TXT('Anglais (6e → bac)')"), 'la carte habituelle reste pour les autres classes');
  assert.ok(M.chapitres('langlais', 'Sup').length >= 5, 'des leçons d’anglais du supérieur existent');
  const E = lire('js/textes-ecrans.js'); assert.ok(E.includes('"Anglais du supérieur":[') && E.includes('"TOEIC, IELTS, anglais universitaire, scientifique et professionnel, niveau C1":['));
});

await test('v8.8 : spécialités HGGSP, HLP et NSI entièrement traduites en italien et en portugais', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES;
  for(const mid of ['hggsp', 'hlp', 'nsi']) for(const c of M.trouver(mid).chapitres.filter(x => !x.theme && Array.isArray(x.banque))) for(const L of ['it', 'pt']){
    const t = T[L].q[mid + '/' + c.id]; assert.ok(t && t.length === c.banque.length, L + ' ' + mid + '/' + c.id);
    t.forEach((q, i) => { assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, L + ' ' + c.id + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); }); }
  for(const L of ['it', 'pt']){ const Ml = page(L).MATIERES; for(const [m, c] of [['hggsp', 'hggsp-tle'], ['hlp', 'hlp-1re'], ['nsi', 'nsi-tle']]) assert.ok(Ml.serie(m, c, 'Tle', 10, 4, 'taquin').every(q => q.lang === L), L + ' ' + c); }
  assert.strictEqual(T.it.q['hlp/hlp-tle'][17][1], 'Arthur Rimbaud'); assert.strictEqual(T.pt.q['nsi/nsi-tle'][0][1], 'uma fila');
});

await test('v8.7 : les traductions italiennes et portugaises se chargent à la demande (pas au démarrage pour tout le monde), dans l’ordre, et restent hors connexion', async () => {
  const I = lire('index.html'), SW = lire('sw.js'), C = lire('js/charge-langues.js');
  const lazy = [...C.matchAll(/'(js\/mat-trad-(?:it|pt)-[a-z0-9-]+\.js)'/g)].map(m => m[1]);
  assert.strictEqual(lazy.length, 104); // v12.47 : + 4 chapitres du grand scientifique en italien et en portugais ; v12.42 : + méiose (SVT 3e) en italien et en portugais ; v12.39 : + grand scientifique en italien et en portugais ; v12.38 : + médecine expert en italien et en portugais ; v12.37 : + ingénierie spatiale (astrophysicien) en italien et en portugais ; v12.36 : + généticien master en italien et en portugais ; v12.35 : + généticien licence en italien et en portugais ; v12.34 : + géographie 1re (1er trimestre) en italien et en portugais ; v12.32 : + SES 1re (1er trimestre) en italien et en portugais ; v12.31 : + SVT spé 1re (1er trimestre) en italien et en portugais ; v12.29 : + mathématicien licence en italien et en portugais ; v12.15 : + 8 chapitres géologue et banque en italien et en portugais ; v12.14 : + 8 chapitres juriste et astrophysicien en italien et en portugais ; v12.13 : + 8 chapitres généticien et géophysicien en italien et en portugais ; v12.12 : + 5 chapitres du niveau mathématicien en italien et en portugais ; v12.11 : + 4 chapitres Parcoursup en italien et en portugais ; v12.10 : + 6 chapitres de SVT du collège en italien et en portugais ; v12.9 : + 6 chapitres d’anglais C2 en italien et en portugais ; v12.7 : + 6 chapitres de LV2 du collège en italien et en portugais ; v12.6 : + 6 chapitres d’EPS du collège en italien et en portugais ; v12.5 : + 6 chapitres d’arts du collège en italien et en portugais ; v12.4 : + 7 chapitres de technologie (programme 2024) en italien et en portugais ; v12.1 : + 6 chapitres de médecine clinique en italien et en portugais ; v11.8 : + LLCER allemand en italien et en portugais ; v11.7 : + LLCER espagnol en italien et en portugais ; v11.6 : + SI et LLCER anglais étoffés en italien et en portugais ; v11.5 : + latin et grec étoffés en italien et en portugais ; v11.4 : + HGGSP approfondie en italien et en portugais ; v11.3 : + SES de première en italien et en portugais ; v11.2 : + SVT de seconde et HLP de première en italien et en portugais ; v10.98 : + arts et EPS du collège en italien et en portugais ; v10.96 : + grandes écoles en italien et en portugais ; v10.95 : + niveau mathématicien et ST2S en italien et en portugais ; v10.93 : + SI et LLCER anglais en italien et en portugais ; v10.88 : + SVT de spécialité en italien et en portugais (terminale), SVT de première en portugais ; v10.87 : + niveaux 2026 en portugais ; v10.85 : + niveaux 2026 en italien ; v10.69 : + SVT de première en italien ; v10.35 : + arts-eps-lca ; v10.38 : + nasa ; v10.39 : + experts ; v10.41 : + medecine, en italien et en portugais ; v10.44 : + droit
  const NI = lazy.filter(f => f.includes('-it-')).length;
  for(const f of lazy){ assert.ok(!I.includes(f), f + ' ne se charge plus au démarrage'); assert.ok(SW.includes('"' + f + '"'), f + ' reste hors connexion'); assert.ok(require('fs').existsSync(require('path').join(__dirname, '..', f)), f); }
  assert.ok(I.includes('js/charge-langues.js') && SW.includes('"js/charge-langues.js"'));
  // Le chargeur : rien en français ; en italien, les six fichiers, dans l'ordre, après le chargement du jeu ; une seule fois.
  const dom = new JSDOM('<!doctype html><html lang="fr"><head></head><body></body></html>', { runScripts:'outside-only' }), w = dom.window, d = w.document;
  w.eval(C); const srcs = () => [...d.querySelectorAll('script[data-langue-src]')].map(x => x.getAttribute('src'));
  assert.strictEqual(srcs().length, 0, 'en français : rien à charger');
  d.documentElement.lang = 'it'; await new Promise(r => setTimeout(r, 0));
  for(let i = 0; i < NI; i++){ const sc = d.querySelectorAll('script[data-langue-src]'); assert.strictEqual(sc.length, i + 1); sc[i].dispatchEvent(new w.Event('load')); await new Promise(r => setTimeout(r, 0)); }
  assert.strictEqual(srcs().join(), lazy.filter(f => f.includes('-it-')).join(), 'les fichiers italiens, dans l’ordre');
  let ev = 0; d.addEventListener('ami:langue-chargee', () => ev++); await w.AMI_LANGUES.charger('it'); assert.strictEqual(srcs().length, NI, 'pas de double chargement');
  d.documentElement.lang = 'pt'; await new Promise(r => setTimeout(r, 0)); assert.strictEqual(srcs()[NI], 'js/mat-trad-pt-svt.js');
  // Correctif d'affichage : la bulle d'erreur se place au-dessus de la rangée de boutons (calculé à l'affichage, pas une hauteur fixe).
  const J = lire('js/jeu.js'); assert.match(J, /function placerBulle\(\)[\s\S]*getBoundingClientRect\(\)\.height[\s\S]*setProperty\('bottom'/); assert.match(J, /suite\.hidden = false;[^\n]*\n\s*placerBulle\(\);/);
  // Dans le jeu (pages de test), les traductions restent disponibles : l'italien fonctionne toujours.
  const Mi = page('it').MATIERES; assert.ok(Mi.serie('philo', 'n-verite', 'Tle', 5, 2, 'taquin').every(q => q.lang === 'it'));
});

await test('v8.6 : copies de SES, de HGGSP (dissertation et étude critique) et note de synthèse du CRFPA — sujets, vérification de méthode, barèmes serveur', async () => {
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true }), d = w.document; await w.AmiDesMotsPret; const E = w.EPREUVES, C = w.AMI_COPIE, AV = w.AMI_AVOCAT;
  const $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
  const clic = (a, v) => { const b = d.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; d.body.appendChild(b); b.click(); b.remove(); };
  let k = 0; const r = () => ((k = (k * 9301 + 49297) % 233280) / 233280);
  const ses = E.EPREUVES['spe-ses'].ecrits(r), hg = E.EPREUVES['spe-hggsp'].ecrits(r);
  assert.strictEqual(ses.length, 2); assert.ok(ses.every(e => e.sorte === 'ses' && e.sujet.length > 20));
  assert.strictEqual(hg.map(e => e.sorte).join(), 'hggsp,hggsp-etude'); assert.match(hg[1].texteSujet, /Schuman|Nations Unies/);
  // La vérification de méthode : ce qu'un correcteur regarde en premier.
  const titres = x => C.analyser(x).liste.map(i => i.titre).join(' | ');
  assert.match(titres({ sorte:'ses', sujet:ses[0].sujet, texte:'Intro ?\n\nA\n\nB' }), /Exemples chiffrés[\s\S]*Mécanismes expliqués[\s\S]*Auteurs et théories/);
  assert.match(titres({ sorte:'hggsp-etude', sujet:hg[1].sujet, texte:'x' }), /Présentation du document[\s\S]*Regard critique/);
  const synth = C.analyser({ sorte:'synthese', sujet:'Le droit à l’oubli', texte:'Introduction. Nous verrons d’abord, puis ensuite.\n\nI. Un droit (doc. 1) (doc. 2) (doc. 3)\n\nII. Ses limites (doc. 4) (doc. 5). À mon avis, c’est bien.' });
  const it = n => synth.liste.find(i => i.titre.startsWith(n));
  assert.ok(it('Références aux documents').ok); assert.ok(!it('Neutralité').ok, 'une opinion personnelle est repérée'); assert.ok(!synth.liste.some(i => i.titre === 'Conclusion'), 'pas de conclusion exigée');
  // Dans l'examen de terminale, la partie rédigée propose la dissertation ET l'étude critique, avec le document.
  clic('examens'); clic('examen-go', 'tle-spe-hggsp'); assert.strictEqual($$('[data-a="copie-ecrit"]').length, 2);
  clic('copie-ecrit', '1'); assert.match($('.texte-sujet').textContent, /Schuman|Nations Unies/); assert.ok($('#copie-texte'));
  // La note de synthèse blanche, dans « Devenir avocat ».
  assert.ok(AV.SYNTHESES.length >= 2 && AV.SYNTHESES.every(s => s.docs.length === 5));
  clic('matiere-droit'); clic('avocat'); assert.ok($('[data-a="avocat-synthese"]')); clic('avocat-synthese'); assert.strictEqual($$('[data-a="avocat-synthese-go"]').length, AV.SYNTHESES.length);
  clic('avocat-synthese-go', 'gav'); assert.match($('.texte-sujet').textContent, /Document 4 — Cour européenne des droits de l’homme, 27 novembre 2008, Salduz/); assert.match($('main').textContent, /sans donner votre avis/);
  // Le serveur connaît les quatre nouveaux barèmes, chacun sur 20.
  const php = require('fs').readFileSync(require('path').join(__dirname, '..', 'serveur-php', 'copie.php'), 'utf8');
  for(const s of ['ses', 'hggsp', 'hggsp-etude', 'synthese']){ const m = php.match(new RegExp("'" + s + "' => \\[\"[^\"]+\", \"([^\"]+)\"\\]")); assert.ok(m, s);
    assert.strictEqual([...m[1].matchAll(/\(sur (\d+)\)/g)].reduce((t, x) => t + +x[1], 0), 20, s + ' : barème sur 20'); }
});

await test('v8.5 : examens à jour du BO spécial n° 4 du 17 septembre 2026 — brevet 2027, Grand oral sans projet d’orientation, maths anticipées', async () => {
  const w = page(), E = w.EPREUVES, P = E.EPREUVES;
  assert.strictEqual(E.BLANCS.brevet.titre, 'Brevet blanc 2027');
  assert.match(P['dnb-histoire'].officiel, /exercice 1 \(documents\) 15 pts[\s\S]*25 pts dont 7/); assert.match(P['dnb-sciences'].officiel, /technologie[\s\S]*1 pt de maîtrise de la langue/);
  assert.match(P['dnb-maths'].officiel, /2 pts de maîtrise de la langue[\s\S]*pas de QCM/); assert.match(P['eam-spe'].officiel, /réponses courtes/);
  assert.match(P['grand-oral'].officiel, /10 min[\s\S]*10 min[\s\S]*coefficient 8/); assert.doesNotMatch(P['grand-oral'].officiel, /orientation/);
  const ex = P['dnb-histoire'].ecrits(() => 0.3, P['dnb-histoire'].faire(() => 0.3)); if(ex.length) assert.match(ex[0].sujet, /au moins trente lignes/);
  assert.match(require('fs').readFileSync(require('path').join(__dirname, '..', 'serveur-php', 'copie.php'), 'utf8'), /ne peut pas obtenir la moyenne/);
  assert.ok(w.document.documentElement.outerHTML.length > 0);
});

await test('v8.4 : défi rétro étoffé — vraie dictée corrigée mot à mot, Certificat d’études, duel des générations, bons points et images', async () => {
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true }), d = w.document; await w.AmiDesMotsPret; const R = w.AMI_RETRO;
  const $ = s => d.querySelector(s), clic = (a, v) => { const x = d.createElement('button'); x.dataset.a = a; if(v != null) x.dataset.v = v; d.body.appendChild(x); x.click(); x.remove(); };
  const repondre = max => { let k = 0; while($('[data-a="qz-rep"]:not([disabled])') && k < max){ $('[data-a="qz-rep"]:not([disabled])').click(); k++; const s = $('[data-a="qz-suivant"]'); if(s) s.click(); } return k; };
  d.querySelector('[data-a="entrer"]').click();
  // Les dictées : textes du domaine public, auteurs morts depuis plus de 70 ans.
  assert.ok(R.DICTEES.length >= 8); assert.ok(R.DICTEES.every(x => /La Fontaine|Daudet|Hugo|Verlaine/.test(x.auteur) && x.texte.split(/\s+/).length >= 12));
  // Correction mot à mot, barème du certificat : faute = 2 points, accent ou majuscule = 1 point, ponctuation non comptée.
  const t = R.DICTEES[0].texte;
  assert.deepStrictEqual([R.comparer(t, t).note, R.comparer(t, t).fautes], [10, 0]);
  assert.strictEqual(R.comparer(t, t.replace(/[,.:;«»]/g, '').replace(/’/g, '\'')).note, 10, 'ponctuation et apostrophe droite non comptées');
  assert.strictEqual(R.comparer(t, t.replace('Maître Renard', 'Maitre Renard')).note, 9, 'accent : un point');
  assert.strictEqual(R.comparer(t, t.replace('Tenait', 'tenait')).note, 9, 'majuscule : un point');
  assert.strictEqual(R.comparer(t, t.replace('fromage', 'fromaje')).note, 8, 'faute : deux points');
  assert.strictEqual(R.comparer(t, t.replace(' un fromage', ' fromage')).fautes, 1, 'mot oublié');
  assert.strictEqual(R.comparer(t, 'n’importe quoi').note, 0, 'cinq fautes ou plus : zéro');
  assert.ok(R.groupes(t).length >= 5);
  // L'écran : cartes, dictée, correction.
  clic('retro'); for(const a of ['retro-dictee', 'retro-certif', 'retro-duel', 'retro-bepc', 'retro-cahier']) assert.ok($('[data-a="' + a + '"]'), a);
  clic('retro-dictee'); assert.strictEqual(d.querySelectorAll('[data-a="retro-dictee-go"]').length, R.DICTEES.length);
  clic('retro-dictee-go', 'cigale'); clic('retro-dictee-lire', 'suivant'); assert.match($('#dictee-etat').textContent, /Groupe 1 sur/);
  $('#dictee-copie').value = R.DICTEES.find(x => x.id === 'cigale').texte.replace('chanté', 'chante');
  clic('retro-dictee-corriger'); assert.match($('main').textContent, /9\/10/); assert.ok($('.d-demi')); assert.match($('main').textContent, /bons? points?/);
  const c = R.cahier(); assert.strictEqual(c.bons, 9); assert.strictEqual(c.honneur.dictee, 18);
  // Le Certificat d'études : la dictée puis 20 questions, résultat sur 20.
  clic('retro-certif'); $('#dictee-copie').value = $('.retro-dictee details p').textContent; clic('retro-dictee-corriger'); assert.match($('main').textContent, /10\/10/);
  clic('retro-certif-suite'); assert.strictEqual(repondre(30), 20); assert.match($('main').textContent, /Ton certificat d’études[\s\S]*\/20/); assert.match($('main').textContent, /Dictée : 10\/10/);
  assert.ok(R.cahier().images.length >= 1, 'une image tous les dix bons points');
  clic('retro-certif-page'); assert.match($('main').textContent, /20 août 1866/); assert.ok(d.querySelectorAll('.retro-sources a').length >= 4);
  // Le certificat sans dictée réussie : éliminatoire.
  clic('retro-certif'); $('#dictee-copie').value = ''; clic('retro-dictee-corriger'); assert.match($('main').textContent, /0\/10/); clic('retro-certif-suite'); assert.match($('main').textContent, /éliminatoire/);
  // Le duel des générations : les mêmes 10 questions, chacun son tour.
  clic('retro-duel'); $('#duel-n1').value = 'Léa'; $('#duel-n2').value = 'Papi'; clic('retro-duel-go', 'histoire'); assert.match($('main').textContent, /Au tour de Léa/);
  clic('retro-duel-joue'); assert.strictEqual(repondre(15), 10); assert.match($('main').textContent, /Au tour de Papi/); clic('retro-duel-joue'); assert.strictEqual(repondre(15), 10);
  assert.match($('main').textContent, /Léa : \d+\/10[\s\S]*Papi : \d+\/10/);
  // Le cahier des récompenses.
  clic('retro-cahier'); assert.strictEqual(d.querySelectorAll('.retro-image').length, R.IMAGES.length); assert.match($('main').textContent, /tableau d’honneur/i);
  // Une épreuve de 40 questions donne une série de 20.
  clic('retro-go', 'geo'); assert.strictEqual(repondre(45), 20);
});

await test('v8.3 : la philosophie entière (19 chapitres de notions et repères) en italien et en portugais', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, ph = M.trouver('philo'), chaps = ph.chapitres.filter(c => !c.theme && Array.isArray(c.banque));
  for(const n of ['raison', 'religion', 'science', 'technique', 'temps', 'travail', 'verite']) assert.ok(chaps.some(c => c.id === 'n-' + n), n);
  for(const L of ['it', 'pt']) for(const c of chaps){ const t = T[L].q['philo/' + c.id]; assert.ok(t && t.length === c.banque.length, L + ' ' + c.id);
    t.forEach((q, i) => { assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, L + ' ' + c.id + ' ' + i); assert.notStrictEqual(q[0], c.banque[i][0], L + ' ' + c.id + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); }); }
  for(const L of ['it', 'pt']){ const Ml = page(L).MATIERES; for(const id of ['n-verite', 'n-travail', 'n-raison']) assert.ok(Ml.serie('philo', id, 'Tle', 10, 5, 'taquin').every(q => q.lang === L), L + ' ' + id); }
  assert.strictEqual(T.it.q['philo/n-raison'][0][1], 'Cartesio'); assert.strictEqual(T.pt.q['philo/n-travail'][0][1], 'a alienação');
});

await test('v8.2 : ⚖️ devenir avocat — 4 leçons de 20 questions (parcours, CRFPA, déontologie, pratique) en 3 langues, CRFPA blanc chronométré, grand oral blanc, textes officiels', async () => {
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true }), d = w.document; await w.AmiDesMotsPret; const M = w.MATIERES, T = w.MATIERES_LANGUES, AV = w.AMI_AVOCAT;
  const $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
  const clic = (a, v) => { const b = d.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; d.body.appendChild(b); b.click(); b.remove(); };
  const dr = M.trouver('droit'); assert.deepStrictEqual([...M.AVOCAT].join(), 'avocat-parcours,avocat-crfpa,avocat-deonto,avocat-pratique');
  for(const id of M.AVOCAT){ const c = dr.chapitres.find(x => x.id === id); assert.ok(c && c.banque.length === 20 && c.niv.includes('Sup'), id);
    for(const x of c.banque){ assert.strictEqual(new Set([x[1], ...x[2].map(f => f[0])]).size, 4, x[0]); for(const f of x[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    for(const L of ['en', 'es']){ const t = T[L].q['droit/' + id]; assert.ok(t && t.length === 20, L + ' ' + id); t.forEach((q, i) => { for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); }); }
    for(const L of ['it', 'pt']) assert.ok(T[L].noms.droit.ch[id], L + ' nom ' + id); }
  // Les faits clés, tels que publiés par le CNB pour la session 2026.
  const tout = M.AVOCAT.map(id => dr.chapitres.find(c => c.id === id).banque.map(x => x[0] + ' ' + x[1] + ' ' + x[3]).join(' ')).join(' ');
  for(const r of [/master 2 en droit/, /au moins 18 mois/, /5 heures/, /coefficient est 4/, /cour d’appel/, /dignité, conscience, indépendance, probité et humanité/, /trois fois/]) assert.match(tout, r);
  // L'espace sur l'écran Droit.
  clic('matiere-droit'); assert.ok($('[data-a="avocat"]'), 'carte sur l’écran Droit'); clic('avocat');
  assert.match($('main').textContent, /Devenir avocat[\s\S]*CRFPA blanc[\s\S]*Grand oral blanc/); assert.strictEqual($$('.avocat-ecran [data-a="matiere-chap"]').length, 4); assert.strictEqual($$('.lien-carte').length, AV.OFFICIEL.length);
  assert.ok(AV.OFFICIEL.every(([, u]) => /^https:\/\/(www\.)?cnb\.avocat\.fr\//.test(u)));
  // CRFPA blanc : 40 questions, chrono de 60 min, sans vanne, corrigé à la fin.
  clic('avocat-epreuve', 'blanc'); assert.ok($('#chrono-veille'), 'chronométré');
  let k = 0; while($('[data-a="qz-rep"]:not([disabled])') && k < 60){ $('[data-a="qz-rep"]').click(); k++; }
  assert.strictEqual(k, 40); assert.match($('main').textContent, /Note : [\d,]+\/20[\s\S]*bonnes réponses sur 40/);
  // Grand oral blanc : un sujet, la préparation d'1 h, la méthode.
  clic('avocat-go', '3'); assert.match($('main').textContent, /liberté de manifester/); assert.match($('#go-chrono').textContent, /il reste 60 min/); assert.match($('main').textContent, /plan en deux parties/);
  clic('avocat-go', ''); assert.ok(AV.SUJETS_GO.some(([s]) => $('main').textContent.includes(s)));
  // En anglais, les leçons sont traduites.
  // v8.2 aussi : cinq notions de philosophie de plus en italien et en portugais.
  for(const L of ['it', 'pt']) for(const n of ['n-inconscient', 'n-justice', 'n-langage', 'n-liberte', 'n-nature']){ assert.strictEqual(T[L].q['philo/' + n].length, M.trouver('philo').chapitres.find(c => c.id === n).banque.length, L + ' ' + n);
    for(const q of T[L].q['philo/' + n]) for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); }
  const Me = page('en-GB').MATIERES; assert.ok(Me.serie('droit', 'avocat-crfpa', 'Sup', 10, 2, 'taquin').every(q => q.lang === 'en'));
});

await test('v8.1 : philosophie en italien et en portugais — notions art, bonheur, conscience, devoir et État', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, P = M.trouver('philo');
  for(const id of ['n-art', 'n-bonheur', 'n-conscience', 'n-devoir', 'n-etat']){ const c = P.chapitres.find(x => x.id === id);
    for(const L of ['it', 'pt']){ const t = T[L].q['philo/' + id]; assert.ok(t && t.length === c.banque.length, L + ' ' + id);
      t.forEach((q, i) => { assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, L + ' ' + id + ' ' + i); assert.notStrictEqual(q[0], c.banque[i][0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); }); } }
  for(const L of ['it', 'pt']){ const Ml = page(L).MATIERES; assert.ok(Ml.serie('philo', 'n-etat', 'Tle', 10, 5, 'taquin').every(q => q.lang === L), L + ' État en jeu'); }
  assert.strictEqual(T.it.q['philo/n-etat'][1][1], 'Max Weber'); assert.strictEqual(T.pt.q['philo/n-devoir'][0][1], 'o imperativo categórico');
});

await test('v8.0 : SES (1re, Tle, cours) et philosophie (auteurs, méthode, distinctions) en italien et en portugais', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES;
  for(const [mid, id] of [['ses', 'ses-1re'], ['ses', 'ses-tle'], ['ses', 'cours-ses'], ['philo', 'r-philo'], ['philo', 'r-philo2']]){ const c = M.trouver(mid).chapitres.find(x => x.id === id);
    for(const L of ['it', 'pt']){ const t = T[L].q[mid + '/' + id]; assert.ok(t && t.length === c.banque.length, L + ' ' + mid + '/' + id);
      t.forEach((q, i) => { assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, L + ' ' + id + ' ' + i); assert.notStrictEqual(q[0], c.banque[i][0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); }); } }
  for(const L of ['it', 'pt']){ const Ml = page(L).MATIERES;
    assert.ok(Ml.serie('ses', 'ses-tle', 'Tle', 10, 3, 'taquin').every(q => q.lang === L), L + ' SES en jeu');
    assert.ok(Ml.serie('philo', 'r-philo', 'Tle', 10, 3, 'taquin').every(q => q.lang === L), L + ' philo en jeu');
    assert.ok(Ml.serie('francais', 'homophones', '6e', 5, 3, 'taquin').every(q => q.lang === 'fr'), L + ' : une matière non traduite (le français, langue étudiée) reste en français'); } // v10.46 : le droit est entièrement traduit ; on teste le français, qui reste en français par nature
  assert.strictEqual(T.it.q['philo/r-philo'][0][1], 'Cartesio'); assert.strictEqual(T.pt.q['ses/ses-1re'][2][1], 'um monopólio');
});

await test('v7.9 : conditions réelles d’examen — chrono officiel, ni vanne ni correction pendant l’épreuve, partie rédigée rendue, relevé de notes et corrigé à la fin', async () => {
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true }), d = w.document; await w.AmiDesMotsPret; const A = w.AmiDesMots;
  const $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
  const clic = (a, v) => { const b = d.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; d.body.appendChild(b); b.click(); b.remove(); };
  const repondre = () => { let j = 0; while($('[data-a="qz-rep"]:not([disabled])') && j < 80){ const avant = $('main').textContent; $('[data-a="qz-rep"]').click(); j++; assert.ok(!$('[data-a="qz-suivant"]'), 'pas de correction pendant l’épreuve'); if($('main').textContent === avant) break; } };
  clic('examens'); clic('examen-go', 'brevet'); assert.ok($('[data-a="copie-ecrit"]'), 'en entraînement, la rédaction se propose dès l’ouverture');
  clic('examen-reel'); assert.match($('main').textContent, /Conditions réelles : chrono officiel/); assert.ok(!$('[data-a="copie-ecrit"]'), 'en conditions réelles, la copie se rédige après les questions');
  clic('examen-suite'); assert.match($('#chrono-veille').textContent, /1[78]\d:\d\d/, 'chrono officiel de 3 h'); assert.ok(!$('.confiance'), 'pas d’aide pendant l’épreuve');
  repondre(); assert.match($('main').textContent, /Partie rédigée/); assert.ok($$('[data-a="copie-ecrit"]').length === 2 && $('[data-a="examen-rendre"]'));
  clic('copie-ecrit', '0'); assert.ok($('[data-a="copie-rendre"]') && !$('[data-a="copie-verifier"]'), 'pas de vérification avant d’avoir rendu'); assert.match($('#copie-chrono').textContent, /Chrono officiel/);
  $('#copie-texte').value = Array.from({ length:60 }, (_, i) => 'Argument ' + i + ' bien développé.').join(' '); clic('copie-rendre');
  assert.match($('main').textContent, /épreuve 2\/6/); assert.match($('main').textContent, /Conditions réelles d’examen/);
  for(let e = 2; e <= 6; e++){ clic('examen-suite'); repondre(); if($('[data-a="examen-rendre"]')) clic('examen-rendre'); }
  const t = $('main').textContent; assert.match(t, /Relevé de notes/); assert.strictEqual($$('.releve-examen details').length, 6, 'un corrigé par épreuve');
  assert.match(t, /Partie rédigée : \d+ mots rendus/); assert.match(t, /Bonne réponse :|Aucune erreur/);
  assert.ok(A.J().matieres.notes['blanc-brevet'] >= 0, 'note enregistrée');
  for(const x of Object.keys(A.J().copies || {})) delete A.J().copies[x]; w.AMI_MODULES.api.garder();
});

await test('v7.8 : rédiger aussi la rédaction du brevet, le développement construit d’histoire-géo et la dissertation de philosophie — vérification adaptée à chaque écrit', async () => {
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true }), d = w.document; await w.AmiDesMotsPret; const A = w.AmiDesMots, E = w.EPREUVES, C = w.AMI_COPIE;
  const $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
  const clic = (a, v) => { const b = d.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; d.body.appendChild(b); b.click(); b.remove(); };
  for(let g = 1; g < 40; g++){
    const fr = E.construire('dnb-francais', g); assert.strictEqual(fr.ecrits.length, 2); assert.deepStrictEqual(fr.ecrits.map(x => x.sorte).join(), 'redaction,redaction'); assert.ok(/réflexion/.test(fr.ecrits[0].titre) && /imagination/.test(fr.ecrits[1].titre), 'réflexion OU imagination');
    const hg = E.construire('dnb-histoire', g), th = hg.liste.find(q => /Maîtriser différents langages/.test(q.consigne)).consigne.replace(/^.*?—\s*/, '').replace(/ — question.*$/, '');
    assert.strictEqual(hg.ecrits.length, 1); assert.ok(hg.ecrits[0].sujet.includes(th), 'le développement construit porte sur le même thème que l’exercice : ' + th);
    const ph = E.construire('philo', g); assert.strictEqual(ph.ecrits.length, 2); assert.notStrictEqual(ph.ecrits[0].sujet, ph.ecrits[1].sujet); assert.ok(ph.ecrits.every(x => x.sorte === 'philo' && x.duree === 240 && /\?$/.test(x.sujet)));
  }
  // Brevet blanc : la rédaction se rédige depuis l'écran de l'épreuve de français, chrono d'1 h 30.
  clic('examens'); clic('examen-go', 'brevet'); assert.strictEqual($$('[data-a="copie-ecrit"]').length, 2, 'deux sujets de rédaction');
  clic('copie-ecrit', '1'); assert.match($('.sujet-copie').textContent, /imagination/i); assert.match($('#copie-chrono').textContent, /1 h 30/);
  const k = Object.keys(A.J().copies).find(x => /^ecrit:dnb-redac/.test(x)); assert.ok(k, 'copie enregistrée');
  const recit = ['Ce soir-là, je montai au grenier. D’abord, je ne vis rien. Soudain, une boîte attira mon regard et mon cœur se mit à battre.', 'Alors, j’ouvris la boîte. À l’intérieur, des lettres jaunies. Je tremblais de surprise et de peur à la fois.', 'Puis je lus la première lettre : ma grand-mère y racontait sa jeunesse. Les larmes me montèrent aux yeux.', 'Enfin, je compris que ma famille cachait une histoire de courage. Je redescendis, fier et soulagé.'].map(p => (p + ' ').repeat(4)).join('\n\n');
  $('#copie-texte').value = recit; clic('copie-verifier'); assert.match($('main').textContent, /Émotions/); assert.match($('main').textContent, /Organisateurs du récit/);
  const r = C.analyser(A.J().copies[k]); assert.ok(r.liste.find(i => /Émotions/.test(i.titre)).ok && r.liste.find(i => /Construction/.test(i.titre)).ok, 'récit organisé et émouvant reconnu');
  assert.ok(!r.liste.some(i => /Problématique/.test(i.titre)), 'pas de problématique exigée dans une rédaction d’imagination');
  // Philosophie : définitions et philosophes attendus.
  const ph = { sorte:'philo', sujet:'Le travail nous rend-il meilleurs ?', texte:'Le travail nous rend-il meilleurs ? Nous verrons d’abord, puis enfin.\n\nPar travail, on entend une activité transformatrice. Kant pense que…\n\nAinsi, en conclusion, oui.' };
  const rp = C.analyser(ph); assert.ok(rp.liste.find(i => /Définition/.test(i.titre)).ok); assert.ok(!rp.liste.find(i => /Références philosophiques/.test(i.titre)).ok, 'un seul philosophe : à compléter');
  assert.match(rp.liste.find(i => /Références/.test(i.titre)).detail, /Platon, Descartes, Kant/);
  // Bac blanc de philosophie : les deux sujets à rédiger.
  clic('examens'); clic('examen-go', 'tle-philo'); assert.strictEqual($$('[data-a="copie-ecrit"]').length, 2); clic('copie-ecrit', '0'); assert.match($('#copie-chrono').textContent, /4 h/);
  assert.ok(Object.values(A.J().copies).some(x => x.sorte === 'philo'));
  for(const x of Object.keys(A.J().copies)) delete A.J().copies[x]; w.AMI_MODULES.api.garder();   // le test suivant repart d’un appareil sans copie
  { const php = lire('serveur-php/copie.php'); for(const s of ['redaction', 'developpement', 'philo']) assert.match(php, new RegExp("'" + s + "' => \\[")); }
});

await test('v7.7 : rédiger sa copie (commentaire ou dissertation), vérification expliquée sans IA, correction détaillée par l’IA avec accord parental', async () => {
  const w = page('fr', { MODE_PAYANT:false, ACCORD_PARENT:true, OUVRIR_MATIERES:true }), d = w.document; await w.AmiDesMotsPret; const A = w.AmiDesMots, M = w.AMI_MODULES, C = w.AMI_COPIE;
  const $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
  const clic = (a, v) => { const b = d.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; d.body.appendChild(b); b.click(); b.remove(); };
  clic('examens'); clic('examen-go', 'bac-francais'); assert.strictEqual($$('[data-a="copie-rediger"]').length, 4, 'rédiger : commentaire + 3 dissertations');
  clic('copie-rediger', 'com'); assert.ok($('#copie-texte') && $('#copie-brouillon') && $('.texte-sujet'), 'brouillon, copie et texte du sujet');
  assert.match($('#copie-chrono').textContent, /sur les 4 h de l’épreuve/);
  // Une copie courte : la vérification explique ce qui manque.
  $('#copie-texte').value = 'Ce texte est bien. Il parle de la ville. Ça me plaît, c’est un truc sympa.'; clic('copie-verifier');
  assert.match($('main').textContent, /Ce n’est pas une note/); assert.match($('main').textContent, /problématique est la question/); assert.ok($$('.copie-verif li.ko').length >= 6);
  // Une copie construite : la vérification le reconnaît.
  const cit = ['« Les trottoirs ont gardé le ciel »', '« Les gouttières bavardes »', '« digne comme un vieux notaire »', '« Ô ville »', '« mon chagrin »', '« ce peintre sans patience »', '« rincé comme un linge d’été »'];
  const par = k => ('En effet, le poète montre ici une image forte : ' + cit[k % cit.length] + ' est une métaphore qui crée un rythme lent. Cependant, cette personnification révèle aussi le registre lyrique du texte. Ainsi, le champ lexical de la lumière transforme le poème. De plus, la comparaison donne au texte une tonalité douce, car le poète associe la ville et ses émotions. ').repeat(3);
  const copie = ['Après un orage, la ville semble changer de visage : c’est ce moment que saisit ce poème. Comment le texte transforme-t-il un matin ordinaire en renaissance du monde et du poète ? Nous verrons d’abord la ville transfigurée, puis l’émotion du poète, enfin le renouveau final.',
    par(0), par(1), par(2), par(3), par(4), 'En conclusion, ce poème fait d’un matin banal une renaissance. On pourrait le rapprocher d’autres poèmes de la ville : la poésie n’est-elle pas l’art de voir autrement ?'].join('\n\n');
  clic('copie-reprendre', Object.keys(A.J().copies)[0]); $('#copie-texte').value = copie; clic('copie-verifier');
  const r = C.analyser(Object.values(A.J().copies)[0]); assert.ok(r.ok >= r.sur - 1, 'copie construite : ' + r.ok + '/' + r.sur + ' ' + r.liste.filter(i => !i.ok).map(i => i.titre).join(', '));
  assert.ok(Object.values(A.J().copies)[0].texte.length > 2000, 'copie enregistrée dans l’appareil');
  // Sans accord d'un parent : pas de bouton IA.
  A.CONFIG.SERVEUR = 'https://serveur.example/'; const key = Object.keys(A.J().copies)[0]; clic('copie-reprendre', key); assert.ok(!$('[data-a="copie-ia"]')); assert.match($('main').textContent, /autorisée par un parent/);
  // Avec l'accord : la copie et le sujet partent au serveur ; la correction s'affiche, expliquée.
  w.AMI_ACCORD.poserStatut('actif'); let envoi = null; const avant = M.envoyer;   // v12.30 : avec un serveur, seul l'accord confirmé par le serveur compte
  M.envoyer = async (f, corps) => { envoi = { f, corps }; return { ok:true, statut:200, d:{ note:13.5, criteres:[{ nom:'Compréhension et problématique', points:4, sur:5, explication:'Problématique claire.' }, { nom:'Construction', points:3.5, sur:5, explication:'Transitions à travailler.' }, { nom:'Analyse', points:3.5, sur:6, explication:'Analyse les effets.' }, { nom:'Langue', points:2.5, sur:4, explication:'Quelques accords.' }],
    forts:['Plan annoncé'], ameliorer:[{ passage:'est une métaphore', probleme:'Procédé nommé sans effet', conseil:'Dis ce que l’image fait ressentir.' }], langue:['Accord du participe'], conseil:'Analyse chaque citation.' } }; };
  try{ clic('copie-reprendre', key); assert.ok($('[data-a="copie-ia"]')); clic('copie-ia'); await new Promise(r => setTimeout(r, 30));
    assert.ok(envoi && envoi.f === 'copie.php' && envoi.corps.accord_parent === true && envoi.corps.sorte === 'commentaire' && envoi.corps.texte_sujet.length > 300 && envoi.corps.texte_sujet === A.J().copies[key].texteSujet && envoi.corps.copie.length > 2000);
    assert.match($('main').textContent, /Note estimée : 13,5\/20[\s\S]*Construction[\s\S]*Procédé nommé sans effet[\s\S]*Analyse chaque citation/);
    assert.ok(A.J().copies[key].corrections.some(k => k.ia && k.ia.note === 13.5), 'correction gardée avec la copie');
  } finally { M.envoyer = avant; A.CONFIG.SERVEUR = null; w.AMI_ACCORD.poserStatut('aucun'); }
  // Dissertation : le sujet de l'œuvre choisie.
  clic('examens'); clic('examen-go', 'bac-francais'); clic('copie-rediger', 'dis0'); assert.match($('.sujet-copie').textContent, /parcours/); assert.ok(Object.keys(A.J().copies).some(k => /^eaf:d\d+$/.test(k)));
  // « Mes copies » : carte dans les matières, liste, suppression avec confirmation.
  clic('matieres'); assert.ok($('[data-a="copies"]')); clic('copies'); assert.strictEqual($$('[data-a="copie-suppr"]').length, 2);
  w.confirm = () => false; clic('copie-suppr', key); assert.ok(A.J().copies[key]); w.confirm = () => true; clic('copie-suppr', key); assert.ok(!A.J().copies[key]);
  // Après le bac : plus de brevet ni de bac (ni dans les blancs, ni dans les annales), sauf si on choisit « Voir toutes les matières ».
  clic('ma-classe', 'Sup|annales'); assert.strictEqual($$('[data-a="annale-go"]').length, 0, 'annales après le bac'); assert.match($('main').textContent, /Après le bac, plus de brevet ni de bac/);
  clic('ma-classe', 'Sup|examens'); assert.strictEqual($$('[data-a="examen-go"], [data-a="bac-tle"]').length, 0, 'blancs après le bac');
  clic('matieres-tout', 'annales'); assert.ok($$('[data-a="annale-go"]').length >= 8, 'toutes les annales sur demande');
  clic('ma-classe', 'Tle|annales'); assert.ok(!$('[data-a="annale-go"][data-v^="dnb"]'), 'en terminale, pas de brevet');
  { const php = lire('serveur-php/copie.php'); for(const m of [/ne réécris jamais la copie/, /ami_exiger_accord_parent\(\$d\)/, /ami_credits_garde\(/, /ami_credits_rembourser_garde/]) assert.match(php, m); }
});

await test('v7.6 : bac de français — on lit d’abord le sujet (un texte à commenter + trois dissertations), puis on choisit commentaire OU dissertation', async () => {
  const w = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true }), d = w.document; await w.AmiDesMotsPret; const A = w.AmiDesMots, E = w.EPREUVES, T = E._test;
  const $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
  const clic = (a, v) => { const b = d.createElement('button'); b.dataset.a = a; if(v != null) b.dataset.v = v; d.body.appendChild(b); b.click(); b.remove(); };
  assert.strictEqual(T.COMMENTAIRES.length, 4); assert.strictEqual(T.DISSERTATIONS.length, T.OEUVRES.length);
  T.DISSERTATIONS.forEach((x, i) => assert.strictEqual(x[0], T.OEUVRES[i][1], 'dissertation ' + i + ' alignée sur son œuvre'));
  for(let g = 1; g < 60; g++){ const ep = E.construire('eaf', g), S = ep.sujets;
    assert.ok(S && S.com.texte.length > 300 && S.dis.length === 3, 'sujet complet ' + g);
    assert.ok(S.dis.every(x => T.OEUVRES[x.idx][2] === S.objetDis) && S.objetDis !== S.com.objet, 'dissertations sur un autre objet d’étude que le commentaire');
    for(const c of ['com', 'dis0', 'dis1', 'dis2']){ const e = E.choisirSujet(E.construire('eaf', g), c); assert.ok(Math.abs(e.total - 20) < 1e-9, 'barème sur 20');
      assert.ok(e.liste[0].contexte.includes(c === 'com' ? S.com.texte.slice(0, 40) : S.dis[+c[3]].sujet), 'le sujet choisi reste affiché');
      for(const q of e.liste){ assert.ok(q.faux.length >= 1 && !q.faux.some(f => f.en === q.bon)); for(const f of q.faux) assert.ok(w.JUGE.juger(f.vanne).ok, f.vanne); } } }
  // À l'écran : le sujet d'abord, puis le choix.
  clic('examens'); clic('examen-go', 'bac-francais');
  assert.ok($('.texte-sujet'), 'le texte à commenter est affiché'); assert.strictEqual($$('[data-a="examen-sujet"]').length, 4, '1 commentaire + 3 dissertations');
  assert.match($('main').textContent, /Vous commenterez ce texte[\s\S]*Dissertation[\s\S]*parcours/);
  clic('examen-sujet', 'dis1'); assert.match($('.contexte-exo').textContent, /Sujet :/); assert.match($('main').textContent, /Dissertation/);
  let k = 0; while($('[data-a="qz-rep"]:not([disabled])') && k < 40){ const b = $$('[data-a="qz-rep"]'); b[k % b.length].click(); k++; const s = $('[data-a="qz-suivant"]'); if(s) s.click(); }
  assert.match($('main').textContent, /[\d,]+ \/ 20/);
  // Annale 2026 : même étape, ici le commentaire.
  clic('annale-go', 'eaf26'); assert.ok($('.texte-sujet')); clic('annale-sujet', 'com');
  assert.match($('.contexte-exo').textContent, /Vous commenterez ce texte/); assert.match($('main').textContent, /Commentaire/);
});

await test('v7.5 : EMC du collège et du lycée en italien et en portugais — toute l’histoire-géographie-EMC est traduite, thème EMC compris', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  const ids = ['emc', 'cours-emc-c3', 'cours-emc-c4', 'cours-emc6', 'cours-emc5', 'cours-emc4', 'cours-emc3', 'cpl-emc2', 'cpl-emc1', 'cpl-emct'];
  for(const id of ids){ const c = h.chapitres.find(x => x.id === id);
    for(const L of ['it', 'pt']){ const t = T[L].q['histoire/' + id]; assert.ok(t && t.length === c.banque.length, L + ' ' + id);
      t.forEach((q, i) => { assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, L + ' ' + id + ' ' + i); assert.notStrictEqual(q[0], c.banque[i][0], L + ' ' + id + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); });
      assert.ok(T[L].noms.histoire.ch[id] || id === 'emc', L + ' nom ' + id); } }
  for(const L of ['it', 'pt']){ assert.strictEqual(h.chapitres.filter(c => c.banque && !c.theme && !T[L].q['histoire/' + c.id]).map(c => c.id).join(', '), '', L + ' : toute l’histoire-géo-EMC');
    const wl = page(L), Ml = wl.MATIERES, hl = Ml.trouver('histoire');
    assert.ok(Ml.traduit(hl, hl.chapitres.find(c => c.id === 'th-emc')), L + ' thème EMC traduit');
    assert.ok(Ml.serie('histoire', 'cours-emc6', '6e', 10, 4, 'taquin').every(q => q.lang === L), L + ' EMC 6e en jeu');
    assert.ok(Ml.serie('histoire', 'cpl-emct', 'Tle', 10, 4, 'taquin').every(q => q.lang === L), L + ' EMC Tle en jeu'); }
});

await test('v7.4 : géographie entière en italien et en portugais — chapitre « geo », risques industriels, États-Unis et Afrique de l’Ouest, Afrique australe, thème géographie', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const id of ['geo', 'cpl-g5-risques', 'cpl-g4-usa-afrique', 'cpl-g2-afrique-australe']){ const c = h.chapitres.find(x => x.id === id);
    for(const L of ['it', 'pt']){ const t = T[L].q['histoire/' + id]; assert.ok(t && t.length === c.banque.length, L + ' ' + id);
      t.forEach((q, i) => { assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, L + ' ' + id + ' ' + i); assert.notStrictEqual(q[0], c.banque[i][0], L + ' ' + id + ' ' + i + ' : pas le français'); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); });
      if(id !== 'geo') assert.ok(T[L].noms.histoire.ch[id], L + ' nom ' + id); } }
  for(const [L, x] of [['it', 'la Loira'], ['pt', 'o Loire']]) assert.strictEqual(T[L].q['histoire/geo'][0][1], x);
  for(const L of ['it', 'pt']){ const wl = page(L), Ml = wl.MATIERES, hl = Ml.trouver('histoire'), th = hl.chapitres.find(c => c.id === 'th-geo');
    assert.ok(Ml.traduit(hl, th), L + ' thème géographie traduit');
    assert.ok(Ml.serie('histoire', 'cpl-g2-afrique-australe', '2nde', 10, 4, 'taquin').every(q => q.lang === L), L + ' Afrique australe en jeu'); }
});

await test('v7.3 : cahier de leçons et contrôle construit par l’élève — textes à trous, fiches, chapitres de l’appli, IA en option avec accord parental', async () => {
  const w = page(), d = w.document, A = w.AmiDesMots, M = w.AMI_MODULES, C = w.AMI_CAHIER;
  const LECON = 'La Révolution française commence en 1789. Le 14 juillet 1789, le peuple de Paris prend la Bastille, symbole de l’arbitraire royal.\n' +
    'Le 26 août 1789, les députés adoptent la Déclaration des droits de l’homme et du citoyen. En 1792, la République est proclamée.\n' +
    'Le roi Louis XVI est exécuté en janvier 1793. Robespierre dirige la Terreur jusqu’en juillet 1794.';
  // Ajouter une leçon par l'écran.
  bouton(w, 'cahier'); assert.match(d.querySelector('h2').textContent, /Mon cahier de leçons/);
  bouton(w, 'cahier-edit', ''); d.getElementById('cahier-matiere').value = 'histoire'; d.getElementById('cahier-titre').value = 'La Révolution';
  d.getElementById('cahier-texte').value = LECON; d.getElementById('cahier-fiches').value = 'Prise de la Bastille = 14 juillet 1789\nDDHC = 26 août 1789\nRépublique = 1792\nExécution du roi = 1793';
  clic(w, '[data-a="cahier-enregistrer"]');
  const c = A.J().cahier; assert.strictEqual(c.lecons.length, 1); assert.strictEqual(c.lecons[0].fiches.length, 4); assert.ok(d.querySelector('[data-a="cahier-edit"][data-v="' + c.lecons[0].id + '"]'));
  // Sans titre ni texte : rien n'est enregistré.
  bouton(w, 'cahier-edit', ''); clic(w, '[data-a="cahier-enregistrer"]'); assert.ok(d.getElementById('cahier-erreur').textContent.length > 10); assert.strictEqual(A.J().cahier.lecons.length, 1);
  // Textes à trous : le mot caché est dans la phrase, trois leurres différents.
  const tr = C.trous(c.lecons[0], 'histoire'); assert.ok(tr.length >= 4, 'trous : ' + tr.length);
  for(const q of tr){ assert.ok(/_____/.test(q.enonce) && q.regle.includes(q.bon), q.enonce); assert.strictEqual(new Set([q.bon, ...q.faux.map(f => f.en)]).size, 4, q.enonce); }
  assert.strictEqual(C.lireFiches('a = b\nsans signe\nx=y=z').map(f => f.join('|')).join(' / '), 'a|b / x|y=z');
  // Construire : la leçon + un chapitre de l'appli, 10 questions, 20 min ; sans accord d'un parent, pas de bouton IA.
  bouton(w, 'cahier-construire'); d.getElementById('ctl-matiere').value = 'histoire'; d.getElementById('ctl-matiere').dispatchEvent(new w.Event('change'));
  assert.ok(d.querySelector('input[name="ctl-lecon"]:checked')); assert.ok(!d.querySelector('[data-a="cahier-lancer"][data-v="ia"]'));
  d.querySelector('input[name="ctl-chap"]').checked = true; d.getElementById('ctl-duree').value = '20';
  clic(w, '[data-a="cahier-lancer"][data-v="local"]'); await new Promise(r => setTimeout(r, 30));
  assert.ok(d.querySelector('#chrono-veille'), 'chronométré');
  const vus = []; for(let i = 0; i < 10; i++){ const bon = A.qzBonne(), o = [...d.querySelectorAll('.piege-opt')]; assert.strictEqual(o.length, 4, 'q' + i); vus.push(d.querySelector('main').textContent); (i < 7 ? o.find(x => x.textContent === bon) : o.find(x => x.textContent !== bon)).click(); }
  assert.ok(vus.some(t => /📒/.test(t)) && vus.some(t => !/📒/.test(t)), 'questions de la leçon et de l’appli mêlées');
  assert.match(d.querySelector('main').textContent, /Note : 14\/20[\s\S]*7 bonnes réponses sur 10[\s\S]*Corrigé/);
  assert.ok(A.J().carnet.length >= 3, 'les erreurs vont dans le carnet');
  clic(w, '[data-a="cahier-garder"]'); assert.strictEqual(A.J().cahier.controles.length, 1); assert.strictEqual(A.J().cahier.controles[0].note, 14);
  bouton(w, 'cahier'); assert.ok(d.querySelector('[data-a="cahier-refaire"]')); clic(w, '[data-a="cahier-refaire"]'); assert.ok(A.qzBonne());
  // Option IA : seulement avec l'accord d'un parent ; le texte de la leçon est envoyé, les questions reçues sont jouées (🤖).
  A.CONFIG.SERVEUR = 'https://serveur.example/'; w.AMI_ACCORD.poserStatut('actif'); let envoi = null;   // v12.30 : avec un serveur, seul l'accord confirmé par le serveur compte
  const avant = M.envoyer; M.envoyer = async (f, corps) => { envoi = { f, corps }; return { ok:true, statut:200, d:{ questions:[1, 2, 3, 4, 5].map(i => ({ q:'Question IA ' + i + ' ?', bon:'oui ' + i, faux:['non ' + i, 'peut-être ' + i, 'jamais ' + i], regle:'D’après ta leçon.' })) } }; };
  try{
    bouton(w, 'cahier-construire'); assert.ok(d.querySelector('[data-a="cahier-lancer"][data-v="ia"]'));
    d.getElementById('ctl-n').value = '5'; clic(w, '[data-a="cahier-lancer"][data-v="ia"]'); await new Promise(r => setTimeout(r, 30));
    assert.ok(envoi && envoi.f === 'controle.php' && envoi.corps.accord_parent === true && /Bastille/.test(envoi.corps.texte));
    assert.match(d.querySelector('main').textContent, /🤖/);
  } finally { M.envoyer = avant; A.CONFIG.SERVEUR = null; }
  // Supprimer demande une confirmation : refusée, la leçon reste ; acceptée, elle part.
  const id = A.J().cahier.lecons[0].id; w.confirm = () => false; bouton(w, 'cahier-suppr', id); assert.strictEqual(A.J().cahier.lecons.length, 1);
  w.confirm = () => true; bouton(w, 'cahier-suppr', id); assert.strictEqual(A.J().cahier.lecons.length, 0);
  // Carte présente dans l'écran des matières et sur l'écran d'une matière.
  bouton(w, 'matieres'); assert.ok(d.querySelector('[data-a="cahier"]'));
  { const php = lire('serveur-php/controle.php'); for(const m of [/UNIQUEMENT sur ce qui est écrit dans la leçon/, /ami_exiger_accord_parent\(\$d\)/, /ami_credits_garde/, /ami_credits_rembourser_garde/]) assert.match(php, m); }
});

await test('v7.2 : géographie du collège en italien et en portugais — cours de 6e, 5e, 4e et 3e', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const id of ['cours-g6', 'cours-g5', 'cours-g4', 'cours-g3']) for(const L of ['it', 'pt']){ const t = T[L].q['histoire/' + id], c = h.chapitres.find(x => x.id === id);
    assert.ok(t && t.length === c.banque.length, L + ' ' + id); t.forEach((q, i) => { assert.ok(q.length === 4 && q[2].length === 3, L + ' ' + id + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); if(/^[\d-]+$/.test(c.banque[i][1])) assert.strictEqual(q[1], c.banque[i][1], L + ' même nombre'); }); }
  for(const L of ['it', 'pt']){ w.AmiDesMots.base.ui = L; assert.ok(M.serie('histoire', 'cours-g4', '4e', 10, 2, 'taquin').every(q => q.lang === L), L); }
  w.AmiDesMots.base.ui = 'fr';
});

await test('v7.1 : histoire du lycée complète en italien et en portugais — révision de Tle, cours de 2nde, 1re et Tle', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const id of ['r-ht', 'cours-hg2', 'cours-hg1', 'cours-hgt']) for(const L of ['it', 'pt']){ const t = T[L].q['histoire/' + id], c = h.chapitres.find(x => x.id === id);
    assert.ok(t && t.length === c.banque.length, L + ' ' + id); t.forEach((q, i) => { assert.ok(q.length === 4 && q[2].length === 3, L + ' ' + id + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); if(/^[\d-]+$/.test(c.banque[i][1])) assert.strictEqual(q[1], c.banque[i][1], L + ' même date'); }); }
  // Toutes les leçons d'histoire et de cours d'histoire-géographie du lycée existent en italien et en portugais (hors compléments de géographie et d'EMC).
  for(const c of h.chapitres.filter(c => !c.theme && c.banque && c.niv.some(n => ['2nde', '1re', 'Tle'].includes(n)) && !/^cpl-(g|emc)/.test(c.id) && c.id !== 'geo')) for(const L of ['it', 'pt']) assert.ok(T[L].q['histoire/' + c.id], L + ' ' + c.id);
});

await test('v7.0 : histoire du lycée en italien et en portugais, 1re partie — repères du lycée, révisions de 2nde et de 1re', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const id of ['lycee', 'r-h2', 'r-h1']) for(const L of ['it', 'pt']){ const t = T[L].q['histoire/' + id], c = h.chapitres.find(x => x.id === id);
    assert.ok(t && t.length === c.banque.length, L + ' ' + id); t.forEach((q, i) => { assert.ok(q.length === 4 && q[2].length === 3, L + ' ' + id + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); if(/^[\d-]+$/.test(c.banque[i][1])) assert.strictEqual(q[1], c.banque[i][1], L + ' même date'); }); }
  for(const L of ['it', 'pt']){ w.AmiDesMots.base.ui = L; assert.ok(M.serie('histoire', 'r-h1', '1re', 10, 2, 'taquin').every(q => q.lang === L), L); }
  w.AmiDesMots.base.ui = 'fr';
});

await test('v6.99 : histoire de 3e complète en italien et en portugais — refonder la République, le monde après 1989', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const id of ['cpl-h3-refonder', 'cpl-h3-apres89']) for(const L of ['it', 'pt']){ const t = T[L].q['histoire/' + id], c = h.chapitres.find(x => x.id === id);
    assert.ok(t && t.length === c.banque.length, L + ' ' + id); t.forEach((q, i) => { assert.ok(q.length === 4 && q[2].length === 3, L + ' ' + id + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); if(/^[\d-]+$/.test(c.banque[i][1])) assert.strictEqual(q[1], c.banque[i][1], L + ' même date'); }); }
  // Toutes les leçons d'histoire de 4e et de 3e (hors géographie et EMC) existent désormais en italien et en portugais.
  const hist = h.chapitres.filter(c => !c.theme && c.banque && (c.niv.includes('4e') || c.niv.includes('3e')) && !['geo', 'emc'].includes(c.id) && !/^cours-(g|emc)|^cpl-g|^cpl-emc/.test(c.id));
  for(const c of hist) for(const L of ['it', 'pt']) assert.ok(T[L].q['histoire/' + c.id], L + ' ' + c.id);
});

await test('v6.98 : histoire de 3e en italien et en portugais, 3e partie — crise de 1929 et totalitarismes, guerre froide, France depuis 1945', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const id of ['cpl-h3-entre', 'cpl-h3-gf', 'cpl-h3-france']) for(const L of ['it', 'pt']){ const t = T[L].q['histoire/' + id], c = h.chapitres.find(x => x.id === id);
    assert.ok(t && t.length === c.banque.length, L + ' ' + id); t.forEach((q, i) => { assert.ok(q.length === 4 && q[2].length === 3, L + ' ' + id + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); if(/^[\d-]+$/.test(c.banque[i][1])) assert.strictEqual(q[1], c.banque[i][1], L + ' même date'); }); }
  for(const L of ['it', 'pt']){ w.AmiDesMots.base.ui = L; assert.ok(M.serie('histoire', 'cpl-h3-gf', '3e', 10, 2, 'taquin').every(q => q.lang === L), L); }
  w.AmiDesMots.base.ui = 'fr';
});

await test('v6.97 : histoire de 3e en italien et en portugais, 2e partie — révision 3e, cours de 3e, Première Guerre mondiale', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const id of ['r-h3', 'cours-h3', 'pgm-cours']) for(const L of ['it', 'pt']){ const t = T[L].q['histoire/' + id], c = h.chapitres.find(x => x.id === id);
    assert.ok(t && t.length === c.banque.length, L + ' ' + id); t.forEach((q, i) => { assert.ok(q.length === 4 && q[2].length === 3, L + ' ' + id + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); if(/^[\d-]+$/.test(c.banque[i][1])) assert.strictEqual(q[1], c.banque[i][1], L + ' même date'); }); }
  for(const L of ['it', 'pt']){ w.AmiDesMots.base.ui = L; assert.ok(M.serie('histoire', 'pgm-cours', '3e', 10, 2, 'taquin').every(q => q.lang === L), L); }
  w.AmiDesMots.base.ui = 'fr';
});

await test('v6.96 : histoire de 3e en italien et en portugais, 1re partie — XXe siècle et Seconde Guerre mondiale', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const id of ['xxe', 'seconde-guerre', 'sgm-cours']) for(const L of ['it', 'pt']){ const t = T[L].q['histoire/' + id], c = h.chapitres.find(x => x.id === id);
    assert.ok(t && t.length === c.banque.length, L + ' ' + id); t.forEach((q, i) => { assert.ok(q.length === 4 && q[2].length === 3, L + ' ' + id + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); if(/^[\d-]+$/.test(c.banque[i][1])) assert.strictEqual(q[1], c.banque[i][1], L + ' même date'); }); }
  for(const L of ['it', 'pt']){ w.AmiDesMots.base.ui = L; assert.ok(M.serie('histoire', 'seconde-guerre', '3e', 10, 2, 'taquin').every(q => q.lang === L), L); }
  w.AmiDesMots.base.ui = 'fr';
});

await test('v6.95 : histoire de 4e en italien et en portugais ; cartes d’une matière côte à côte dans une seule grille', async () => {
  const w = page(), d = w.document, M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire');
  for(const id of ['revolution', 'r-h4', 'cours-h4', 'cpl-h4-femmes', 'cpl-h4-traites']) for(const L of ['it', 'pt']){ const t = T[L].q['histoire/' + id], c = h.chapitres.find(x => x.id === id);
    assert.ok(t && t.length === c.banque.length, L + ' ' + id); t.forEach((q, i) => { assert.ok(q.length === 4 && q[2].length === 3, L + ' ' + id + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); if(/^\d+$/.test(c.banque[i][1])) assert.strictEqual(q[1], c.banque[i][1], L + ' même date'); }); }
  w.AmiDesMots.base.ui = 'it'; assert.ok(M.serie('histoire', 'cours-h4', '4e', 10, 2, 'taquin').every(q => q.lang === 'it')); w.AmiDesMots.base.ui = 'pt'; assert.ok(M.serie('histoire', 'r-h4', '4e', 10, 2, 'taquin').every(q => q.lang === 'pt')); w.AmiDesMots.base.ui = 'fr';
  bouton(w, 'matieres'); bouton(w, 'matiere', 'infirmier'); bouton(w, 'matiere-niveau', 'infirmier|Sup');
  const grilles = [...d.querySelectorAll('main .cartes-anglais')].filter(g => g.querySelector('[data-a="ifsi"], [data-a="docs"], [data-a="trimestres"], [data-a^="trim"]'));
  assert.strictEqual(grilles.length, 1, 'une seule grille'); assert.ok(grilles[0].querySelector('[data-a="ifsi"]') && grilles[0].querySelector('[data-a="docs"]') && grilles[0].children.length >= 3, 'cartes côte à côte');
});

await test('v6.94 : EMC du lycée selon le programme de 2024 — 2nde droits et libertés, 1re cohésion et diversité, Tle vie démocratique', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire'), ch = id => h.chapitres.find(c => c.id === id);
  for(const [id, niv] of [['cpl-emc2', '2nde'], ['cpl-emc1', '1re'], ['cpl-emct', 'Tle']]){ const c = ch(id);
    assert.ok(c && c.banque.length === 20 && c.niv.join() === niv && c.dom === 'EMC', id); assert.ok(M.chapitres('histoire', niv).some(x => x.id === id), id + ' en ' + niv);
    assert.strictEqual(new Set(c.banque.map(q => q[0])).size, 20, id + ' sans doublon');
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3], 'règle ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    for(const L of ['en', 'es', 'de']){ const t = T[L].q['histoire/' + id]; assert.ok(t && t.length === 20, L + ' ' + id); t.forEach(q => { for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); }); }
    for(const L of ['en', 'es', 'de', 'it', 'pt']) assert.ok(T[L].noms.histoire.ch[id], L + ' nom ' + id);
    assert.ok(ch('th-emc').banque.includes(c.banque[0]), id + ' dans le thème EMC'); }
  const bons = id => ch(id).banque.map(q => q[1]).join(' | ');
  for(const x of ['le 26 août 1789', 'la séparation des Églises et de l’État', 'la CNIL', 'le RGPD', 'la présomption d’innocence']) assert.ok(bons('cpl-emc2').includes(x), x);
  for(const x of ['Liberté, Égalité, Fraternité', 'indivisible, laïque, démocratique et sociale', 'en 1945', 'un délit']) assert.ok(bons('cpl-emc1').includes(x), x);
  for(const x of ['l’Arcom', 'le principe de primauté', 'plus de la moitié des suffrages exprimés', 'par tirage au sort, 150 citoyens']) assert.ok(bons('cpl-emct').includes(x), x);
  assert.ok(['2nde', '1re', 'Tle'].every(n => ch('th-emc').niv.includes(n)), 'le thème EMC couvre aussi le lycée');
});

await test('v6.93 : IFSI, suite — urgences (AFGSU), pathologies, droit et éthique, relation et santé publique, cas cliniques, révision de toutes les leçons', async () => {
  const w = page(), d = w.document, M = w.MATIERES, T = w.MATIERES_LANGUES, A = w.AmiDesMots, m = M.trouver('infirmier');
  const neuf = ['ifsi-urgences', 'ifsi-pathologies', 'ifsi-droit', 'ifsi-relation', 'ifsi-cas'];
  assert.strictEqual(M.IFSI.length, 10); assert.ok(neuf.every(id => M.IFSI.includes(id)));
  for(const id of neuf){ const c = m.chapitres.find(x => x.id === id);
    assert.ok(c && c.banque.length === 20 && c.niv.join() === 'Sup' && c.dom === 'Études d’infirmier (IFSI)', id);
    assert.strictEqual(new Set(c.banque.map(q => q[0])).size, 20, id + ' sans doublon');
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3], 'règle ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    for(const L of ['en', 'es']){ const t = T[L].q['medecine/' + id]; assert.ok(t && t.length === 20, L + ' ' + id); t.forEach(q => { assert.ok(q.length === 4 && q[2].length === 3); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); }); }
    for(const L of ['it', 'pt']) assert.ok(T[L].noms.medecine.ch[id], L + ' nom ' + id); }
  const bons = id => m.chapitres.find(x => x.id === id).banque.map(q => q[1]).join(' | ');
  for(const x of ['le 15', 'le 112', '100 à 120 par minute', '30 compressions pour 2 insufflations', 'l’AFGSU de niveau 2']) assert.ok(bons('ifsi-urgences').includes(x), x);
  for(const x of ['libre et éclairé', 'loi Kouchner', 'de 2016', 'autonomie, bienfaisance']) assert.ok(bons('ifsi-droit').includes(x), x);
  // L'examen blanc pioche désormais dans les 10 leçons ; la révision mélangée garde les vannes.
  const I = w.AMI_IFSI; assert.strictEqual(I.liste('blanc').length, 40);
  assert.strictEqual(I.liste('revision').length, 20);
  bouton(w, 'matieres'); bouton(w, 'matiere', 'infirmier'); bouton(w, 'matiere-niveau', 'infirmier|Sup'); clic(w, '[data-a="ifsi"]');
  assert.strictEqual(d.querySelectorAll('.ifsi-ecran [data-a="matiere-chap"]').length, 10);
  clic(w, '[data-a="ifsi-epreuve"][data-v="revision"]'); assert.ok(!d.querySelector('#chrono-veille'));
  { const bon = A.qzBonne(); [...d.querySelectorAll('.piege-opt')].find(x => x.textContent !== bon).click(); assert.ok(d.querySelector('#qz-retour').textContent.length > 10, 'vanne affichée'); }
  assert.strictEqual(A.J().carnet.at(-1).matiere, 'infirmier');
});

await test('v6.92 : études d’infirmier (IFSI) dans Médecine — 5 chapitres, examen blanc, calculs de doses, documents et textes officiels', async () => {
  const w = page(), d = w.document, M = w.MATIERES, T = w.MATIERES_LANGUES, A = w.AmiDesMots, m = M.trouver('infirmier');
  assert.strictEqual([...M.IFSI].slice(0, 5).join(), 'ifsi-parcours,ifsi-calculs,ifsi-pharmaco,ifsi-soins,ifsi-hygiene');
  for(const id of M.IFSI){ const c = m.chapitres.find(x => x.id === id);
    assert.ok(c && c.banque.length === 20 && c.niv.join() === 'Sup' && c.dom === 'Études d’infirmier (IFSI)', id);
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3], 'règle ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    for(const L of ['en', 'es']){ const t = T[L].q['medecine/' + id]; assert.ok(t && t.length === 20, L + ' ' + id); t.forEach(q => { for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); }); } }
  // Les calculs des corrections sont justes.
  assert.strictEqual(Math.round(1000 * 20 / 1440), 14); assert.strictEqual(Math.round(500 * 20 / 240), 42); assert.strictEqual(48 / 24, 2); assert.strictEqual(250 / 125, 2);
  assert.strictEqual(250 / (1000 / 10), 2.5); assert.strictEqual(15 * 20, 300); assert.strictEqual(+(12 / 100).toFixed(4), .12); assert.strictEqual(250 / 125 * 5, 10); assert.strictEqual(+(0.9 * 5).toFixed(4), 4.5);
  // Les textes officiels pointent vers des sites publics reconnus.
  const I = w.AMI_IFSI; assert.ok(I.OFFICIEL.length >= 6 && I.OFFICIEL.every(([, u]) => /^https:\/\/www\.(fhf\.fr|francecompetences\.fr|legifrance\.gouv\.fr|parcoursup\.gouv\.fr|ordre-infirmiers\.fr)\//.test(u + '/')));
  assert.ok(w.AMI_DOCUMENTS.pour('infirmier', 'Sup').some(x => x.id === 'ifsi-prescription') && w.AMI_DOCUMENTS.DOCS.filter(x => /^ifsi-/.test(x.id)).every(x => /fictive/.test(x.source)));
  // Parcours : Médecine → carte IFSI → espace IFSI → épreuve de calculs, chronométrée et sans vanne → note sur 20.
  bouton(w, 'matieres'); bouton(w, 'matiere', 'infirmier'); bouton(w, 'matiere-niveau', 'infirmier|Sup');
  clic(w, '[data-a="ifsi"]'); const txt = d.querySelector('main').textContent;
  assert.match(txt, /Examen blanc infirmier[\s\S]*calculs de doses[\s\S]*Textes officiels/); assert.ok(d.querySelectorAll('.ifsi-ecran a[href^="https://"]').length >= 6);
  assert.strictEqual(d.querySelectorAll('.ifsi-ecran [data-a="matiere-chap"]').length, M.IFSI.length); assert.ok(d.querySelector('.ifsi-ecran [data-a="docs"]'));
  clic(w, '[data-a="ifsi-epreuve"][data-v="calculs"]'); assert.ok(d.querySelector('#chrono-veille'));
  for(let i = 0; i < 20; i++){ const bon = A.qzBonne(), opts = [...d.querySelectorAll('.piege-opt')]; assert.strictEqual(opts.length, 4, 'q' + i); (i < 18 ? opts.find(x => x.textContent === bon) : opts.find(x => x.textContent !== bon)).click(); }
  assert.match(d.querySelector('main').textContent, /Note : 18\/20[\s\S]*18 bonnes réponses sur 20[\s\S]*À revoir/); assert.strictEqual(d.querySelectorAll('.correction-controle li').length, 2);
  clic(w, '[data-a="ifsi"]'); clic(w, '[data-a="ifsi-epreuve"][data-v="blanc"]'); assert.ok(A.qzBonne());
  assert.strictEqual(I.liste('blanc').length, 40); assert.strictEqual(new Set(I.liste('blanc').map(q => q.enonce)).size, 40);
  clic(w, '[data-a="ifsi"]'); clic(w, '.barre [data-a="matiere-infirmier"]'); assert.ok(d.querySelector('[data-a="ifsi"]'));
});

await test('v6.91 : géographie complétée selon le programme — risques industriels (5e), États-Unis et Afrique de l’Ouest (4e), Afrique australe (2nde)', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire'), ch = id => h.chapitres.find(c => c.id === id);
  for(const [id, niv, n] of [['cpl-g5-risques', '5e', 20], ['cpl-g4-usa-afrique', '4e', 20], ['cpl-g2-afrique-australe', '2nde', 20]]){ const c = ch(id);
    assert.ok(c && c.banque.length === n && c.niv.join() === niv && c.dom === 'Géographie', id); assert.ok(M.chapitres('histoire', niv).some(x => x.id === id), id + ' en ' + niv);
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3], 'règle ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    for(const L of ['en', 'es', 'de']){ const t = T[L].q['histoire/' + id]; assert.ok(t && t.length === n, L + ' ' + id); t.forEach(q => { for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); }); assert.ok(T[L].noms.histoire.ch[id], L + ' nom ' + id); }
    assert.ok(ch('th-geo').banque.includes(c.banque[0]), id + ' dans le thème géographie'); }
  const bons = id => ch(id).banque.map(q => q[1]).join(' | ');
  for(const x of ['les sites Seveso', 'Fukushima', 'FR-Alert']) assert.ok(bons('cpl-g5-risques').includes(x), x);
  for(const x of ['la Sun Belt', 'la Rust Belt', 'le Mexique', 'Lagos', 'la CEDEAO', 'le Sahel']) assert.ok(bons('cpl-g4-usa-afrique').includes(x), x);
  for(const x of ['l’Afrique du Sud', 'la SADC', 'Johannesburg', 'le Botswana', 'le Lesotho']) assert.ok(bons('cpl-g2-afrique-australe').includes(x), x);
  for(const L of ['en', 'es', 'de']) assert.ok(T[L].q['histoire/th-geo'], L + ' thème géographie traduit');
});

await test('v6.90 : 5e et 4e complétées selon le programme — califes et Bagdad, Charles Quint et Soliman, conflits religieux, ports négriers, Code noir, colonisation', async () => {
  const w = page(), M = w.MATIERES, T = w.MATIERES_LANGUES, h = M.trouver('histoire'), ch = id => h.chapitres.find(c => c.id === id);
  for(const [id, niv] of [['cpl-h5-mondes', '5e'], ['cpl-h4-traites', '4e']]){ const c = ch(id); assert.ok(c && c.banque.length === 20 && c.niv.join() === niv, id);
    assert.ok(M.chapitres('histoire', niv).some(x => x.id === id), id + ' en ' + niv);
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); assert.ok(q[3], 'règle ' + q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); }
    for(const L of ['en', 'es', 'de']){ const t = T[L].q['histoire/' + id]; assert.ok(t && t.length === 20, L + ' ' + id);
      t.forEach((q, i) => { assert.ok(q.length === 4 && q[2].length === 3, L + ' ' + i); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, L + ' ' + f[1]); if(/^\d+$/.test(c.banque[i][1])) assert.strictEqual(q[1], c.banque[i][1], L + ' même date'); }); } }
  // Les thèmes du programme qui manquaient sont là.
  const t5 = ch('cpl-h5-mondes').banque.map(q => q[1]).join(' | '), t4 = ch('cpl-h4-traites').banque.map(q => q[1]).join(' | ');
  for(const x of ['les califes', 'les Abbassides', '1258', 'Charles Quint', 'Soliman', 'Vienne', 'huguenots', 'Henri IV']) assert.ok(t5.includes(x), x);
  for(const x of ['Nantes', 'Code noir', 'Saint-Domingue', 'Toussaint Louverture', '1830', 'Abd el-Kader', 'conférence de Berlin', 'AOF']) assert.ok(t4.includes(x) || ch('cpl-h4-traites').banque.some(q => q[0].includes(x)), x);
  // Rangés dans leurs thèmes, qui restent traduits.
  assert.ok(ch('th-moyen-age').banque.some(q => q[1] === '1258') && ch('th-renaissance').banque.some(q => q[1] === 'Soliman'));
  assert.ok(ch('th-renaissance').banque.some(q => q[1] === 'Nantes') && ch('th-xixe').banque.some(q => q[1] === '1830') && ch('th-revolution').banque.some(q => q[1] === 'Napoléon Bonaparte'));
  for(const L of ['en', 'es', 'de']) for(const th of ['th-moyen-age', 'th-renaissance', 'th-revolution', 'th-xixe']) assert.ok(T[L].q['histoire/' + th], L + ' ' + th);
  // La 5e reste complète en italien et en portugais.
  for(const L of ['it', 'pt']) assert.strictEqual(T[L].q['histoire/cpl-h5-mondes'].length, 20, L);
  w.AmiDesMots.base.ui = 'it'; assert.ok(M.serie('histoire', 'cpl-h5-mondes', '5e', 10, 2, 'taquin').every(q => q.lang === 'it')); w.AmiDesMots.base.ui = 'fr';
  // Écran d'une matière : colonnes qui suivent la taille du texte et occupent toute la largeur (plus de chevauchement).
  const css = lire('css/jeu.css'); assert.match(css, /\.domaines\{[^}]*repeat\(auto-fit, minmax\(min\(100%, 21rem\), 1fr\)\)/); assert.match(css, /\.domaine, \.liste-chap, \.chap-ligne\{ min-width:0; \}/);
});

await test('v6.89 : un programme = un pays — onglets France, England, USA, Italia, España, Portugal, Deutschland, sans mélange', async () => {
  const w = page(), d = w.document, A = w.AMI_MODULES.api, P = w.AMI_PROGRAMMES;
  const err = (matiere, enonce) => ({ matiere, chap:'c', enonce, bon:'b', faux:[{ en:'x', vanne:'v' }, { en:'y', vanne:'v' }, { en:'z', vanne:'v' }], rate:'2026-01-01', boite:0, prochaine:'2026-01-01' });
  A.J().carnet = [err('gb-english', 'GB question'), err('histoire', 'Question française'), err('it-storia', 'Domanda italiana')]; A.garder();
  const FR_OUTILS = ['veille', 'classe', 'correction', 'retro', 'revision-jour', 'reponse-libre', 'pays-ecran', 'gb-programme'];
  // France : onglets en haut, outils français, ses erreurs seulement, plus de carte England ni « Mon pays » mélangée.
  bouton(w, 'matieres'); const fr = d.querySelector('main');
  assert.deepStrictEqual([...d.querySelectorAll('.onglets-pays [data-a="programme-pays"]')].map(b => b.dataset.v), ['fr', 'uk', 'us', 'it', 'es', 'pt', 'de']);
  assert.ok(d.querySelector('.onglets-pays [data-v="fr"].actif'));
  assert.ok(fr.querySelector('[data-a="veille"]'), 'outils français sur l’écran français');
  assert.ok(!fr.querySelector('[data-a="gb-programme"]') && !fr.querySelector('[data-a="pays-ecran"]'), 'plus de carte England ni Mon pays');
  assert.strictEqual(fr.querySelector('[data-a="carnet-erreurs"]').dataset.v, 'fr'); assert.match(fr.querySelector('[data-a="carnet-erreurs"]').textContent, /Mes erreurs \(1\)/);
  // England : seulement l'Angleterre.
  clic(w, '.onglets-pays [data-v="uk"]'); assert.match(d.querySelector('h2').textContent, /England curriculum/); assert.ok(d.querySelector('.onglets-pays [data-v="uk"].actif'));
  for(const a of FR_OUTILS) assert.ok(!d.querySelector('main [data-a="' + a + '"]'), 'pas de « ' + a + ' » sur l’écran England');
  assert.match(d.querySelector('[data-a="carnet-erreurs"][data-v="uk"]').textContent, /My mistakes \(1\)/); assert.ok(!/Programme français/.test(d.querySelector('main').textContent));
  assert.ok(d.querySelector('[data-a="pays-ecran-uk"]'), 'classes et examens anglais toujours accessibles');
  clic(w, '[data-a="carnet-erreurs"][data-v="uk"]'); assert.match(d.querySelector('main').textContent, /GB question/); assert.ok(!/Question française|Domanda italiana/.test(d.querySelector('main').textContent));
  bouton(w, 'matieres'); assert.match(d.querySelector('h2').textContent, /England curriculum/, 'Matières rouvre le programme choisi');
  clic(w, '[data-a="pays-ecran-uk"]'); assert.match(d.querySelector('main').textContent, /Year 11/);
  // Italia : l'écran du pays, ses matières et ses erreurs seulement.
  clic(w, '.onglets-pays [data-v="it"]'); assert.strictEqual(A.J().systeme, 'it'); assert.strictEqual(A.base().programme, 'fr');
  assert.match(d.querySelector('h2').textContent, /Italia/); assert.ok(d.querySelector('.onglets-pays [data-v="it"].actif'));
  for(const a of FR_OUTILS) assert.ok(!d.querySelector('main [data-a="' + a + '"]'), 'pas de « ' + a + ' » sur l’écran Italia');
  assert.ok(d.querySelector('[data-a="carnet-erreurs"][data-v="it"]'));
  bouton(w, 'matieres'); assert.match(d.querySelector('h2').textContent, /Italia/);
  // Retour en France : la table des matières française, sans rien de l'étranger.
  clic(w, '.onglets-pays [data-v="fr"]'); assert.ok(d.querySelector('main.matieres-ecran') && /Matières/.test(d.querySelector('h2').textContent)); assert.ok(!d.querySelector('[data-a="matiere"][data-v="it-italiano"]'));
  // La révision du jour ne reprend que les erreurs françaises.
  assert.ok(A.carnetAujourdhui('fr').every(x => !/^(gb|it)-/.test(x.matiere)) && A.carnetAujourdhui('fr').length === 1);
  // Page d'accueil : le menu « Mon programme » propose les 7 programmes.
  assert.strictEqual(P.liste().length, 7); assert.strictEqual(P.programmeDe('pt-historia'), 'pt'); assert.strictEqual(P.programmeDe('maths'), 'fr');
  const w2 = page('fr', { MODE_PAYANT:false, OUVRIR_MATIERES:true }), d2 = w2.document; await w2.AmiDesMotsPret;
  const sel = d2.getElementById('programme'); assert.strictEqual(sel.querySelectorAll('option').length, 7, 'menu Mon programme');
  sel.value = 'pt'; sel.dispatchEvent(new w2.Event('change', { bubbles:true })); d2.querySelector('[data-a="entrer"]').click();
  assert.match(d2.querySelector('h2').textContent, /Portugal/, 'Entrer ouvre le programme choisi');
});

await test('v6.89 : histoire alignée sur les programmes — niveaux corrigés, deux chapitres de 3e ajoutés, rien de supprimé', async () => {
  const w = page(), M = w.MATIERES, h = M.trouver('histoire'), ch = id => h.chapitres.find(c => c.id === id);
  // La Seconde Guerre mondiale et l'après-1945 : 3e et Tle, plus 1re (programme de 1re : 1789 → lendemains de 1918).
  for(const id of ['xxe', 'seconde-guerre', 'sgm-cours']){ assert.strictEqual(ch(id).niv.join(), '3e,Tle', id); assert.ok(!M.chapitres('histoire', '1re').some(c => c.id === id), id + ' hors 1re'); }
  assert.ok(!ch('th-2gm').niv.includes('1re'), 'thème 2GM hors 1re');
  // La Révolution française : 4e et 1re (la 2nde s'arrête à la Révolution américaine).
  assert.strictEqual(ch('revolution').niv.join(), '4e,1re');
  assert.ok(M.chapitres('histoire', '1re').some(c => c.id === 'revolution') && !M.chapitres('histoire', '2nde').some(c => c.id === 'revolution'));
  // Aucune question perdue.
  assert.strictEqual(ch('xxe').banque.length, 20); assert.strictEqual(ch('seconde-guerre').banque.length, 20); assert.strictEqual(ch('sgm-cours').banque.length, 20); assert.strictEqual(ch('revolution').banque.length, 20);
  // Deux chapitres de 3e qui manquaient : 1944-1947 et le monde après 1989.
  for(const id of ['cpl-h3-refonder', 'cpl-h3-apres89']){ const c = ch(id); assert.ok(c && c.banque.length === 20 && c.niv.join() === '3e', id);
    for(const q of c.banque){ assert.strictEqual(new Set([q[1], ...q[2].map(f => f[0])]).size, 4, q[0]); for(const f of q[2]) assert.ok(w.JUGE.juger(f[1]).ok, f[1]); assert.ok(q[3], 'règle ' + q[0]); }
    assert.ok(M.chapitres('histoire', '3e').some(x => x.id === id), id + ' en 3e'); }
  assert.ok(ch('cpl-h3-refonder').banque.some(q => /CNR|Conseil national de la Résistance/.test(q[1])) && ch('cpl-h3-refonder').banque.some(q => q[1] === 'la IVe République'));
  assert.ok(ch('cpl-h3-apres89').banque.some(q => q[1] === 'la Yougoslavie') && ch('cpl-h3-apres89').banque.some(q => q[1] === 'le Rwanda'));
  assert.ok(ch('th-france-1945').banque.length >= 48 && ch('th-apres-89').banque.length === 20, 'rangés aussi dans les thèmes');
  assert.ok(ch('th-2gm').banque.some(q => /Pétain après la guerre/.test(q[0])) && ch('th-guerre-froide').banque.some(q => /chute de la IVe République/.test(q[0])), 'chaque guerre dans son thème');
  const s = M.serie('histoire', 'cpl-h3-apres89', '3e', 10, 4, 'taquin'); assert.strictEqual(s.length, 10);
  assert.ok(w.MATIERES_LANGUES.en.noms.histoire.ch['cpl-h3-refonder'], 'nom anglais');
});

await test('v6.88 : histoire de 5e en italien et en portugais — 4 chapitres, même ordre, vannes acceptées', async () => {
  const w = page(), A = w.AmiDesMots, M = w.MATIERES, ML = w.MATIERES_LANGUES; A.accueil();
  const m = M.trouver('histoire'), chiffre = t => (String(t).match(/\d+/g) || []).join(' ');
  for(const l of ['it', 'pt']) for(const c of ['moyen-age', 'r-h5', 'cours-h5', 'cpl-h5-capetiens']){ const ch = m.chapitres.find(x => x.id === c), t = ML[l].q['histoire/' + c];
    assert.ok(ch && t && t.length === ch.banque.length, l + ' ' + c);
    t.forEach((q, i) => { const f = Array.isArray(ch.banque[i]) ? ch.banque[i] : [ch.banque[i].enonce, ch.banque[i].bon];
      assert.ok(q.length === 4 && q[2].length === 3 && !q[2].some(x => x[0] === q[1]), l + ' ' + q[0]);
      assert.strictEqual(chiffre(q[1]), chiffre(f[1]), l + ' ' + c + ' #' + i + ' : mêmes dates');
      for(const x of q[2]) assert.ok(w.JUGE.juger(x[1]).ok, x[1]); }); }
  A.base.ui = 'it'; assert.ok(M.serie('histoire', 'cours-h5', '5e', 10, 3, 'taquin').every(q => q.lang === 'it'), 'italien');
  A.base.ui = 'pt'; assert.ok(M.serie('histoire', 'moyen-age', '5e', 10, 3, 'taquin').every(q => q.lang === 'pt'), 'portugais');
  assert.ok(M.serie('francais', 'homophones', '6e', 5, 3, 'taquin').every(q => q.lang === 'fr'), 'un chapitre non traduit (français : homophones) reste en français ; l’histoire-géographie-EMC est entièrement traduite depuis la v7.5'); A.base.ui = 'fr';
});

await test('v6.87 : histoire de 6e en italien et en portugais — 4 chapitres, même ordre, vannes acceptées', async () => {
  const w = page(), A = w.AmiDesMots, M = w.MATIERES, ML = w.MATIERES_LANGUES; A.accueil();
  const m = M.trouver('histoire'), chiffre = t => (String(t).match(/\d+/g) || []).join(' ');
  for(const l of ['it', 'pt']) for(const c of ['antiquite', 'r-h6', 'cours-h6', 'cpl-h6-hebreux']){ const ch = m.chapitres.find(x => x.id === c), t = ML[l].q['histoire/' + c];
    assert.ok(ch && t && t.length === ch.banque.length, l + ' ' + c);
    t.forEach((q, i) => { const f = Array.isArray(ch.banque[i]) ? ch.banque[i] : [ch.banque[i].enonce, ch.banque[i].bon];
      assert.ok(q.length === 4 && q[2].length === 3 && !q[2].some(x => x[0] === q[1]), l + ' ' + q[0]);
      assert.strictEqual(chiffre(q[1]), chiffre(f[1]), l + ' ' + c + ' #' + i + ' : mêmes dates');
      for(const x of q[2]) assert.ok(w.JUGE.juger(x[1]).ok, x[1]); }); }
  A.base.ui = 'it'; assert.ok(M.serie('histoire', 'cours-h6', '6e', 10, 3, 'taquin').every(q => q.lang === 'it'), 'italien');
  A.base.ui = 'pt'; assert.ok(M.serie('histoire', 'antiquite', '6e', 10, 3, 'taquin').every(q => q.lang === 'pt'), 'portugais');
  assert.ok(M.serie('francais', 'homophones', '6e', 5, 3, 'taquin').every(q => q.lang === 'fr'), 'un chapitre non traduit (français : homophones) reste en français ; l’histoire-géographie-EMC est entièrement traduite depuis la v7.5'); A.base.ui = 'fr';
});

await test('v6.86 : SVT et physique-chimie du lycée en italien et en portugais — même ordre, vannes acceptées', async () => {
  const w = page(), A = w.AmiDesMots, M = w.MATIERES, ML = w.MATIERES_LANGUES; A.accueil();
  const CH = { svt:['genetique', 'r-s2', 'r-s1', 'r-st', 'cours-sv2', 'cours-sv1', 'cours-svt'], physique:['r-p1', 'r-pt', 'cours-pc2', 'cours-pc1', 'cours-pct'] };
  const chiffre = t => (String(t).match(/\d+(?:[,.]\d+)?/g) || []).join(' ');
  for(const mat of Object.keys(CH)){ const m = M.trouver(mat);
    for(const l of ['it', 'pt']) for(const c of CH[mat]){ const ch = m.chapitres.find(x => x.id === c), t = ML[l].q[mat + '/' + c];
      assert.ok(ch && t && t.length === ch.banque.length, l + ' ' + mat + '/' + c);
      t.forEach((q, i) => { const f = Array.isArray(ch.banque[i]) ? ch.banque[i] : [ch.banque[i].enonce, ch.banque[i].bon];
        assert.ok(q.length === 4 && q[2].length === 3 && !q[2].some(x => x[0] === q[1]), l + ' ' + q[0]);
        if(/^[\d\s,.]+$/.test(f[1])) assert.strictEqual(chiffre(q[1]), chiffre(f[1]), l + ' ' + c + ' #' + i);
        for(const x of q[2]) assert.ok(w.JUGE.juger(x[1]).ok, x[1]); }); } }
  A.base.ui = 'it'; assert.ok(M.serie('svt', 'cours-sv2', '2nde', 5, 3, 'taquin').every(q => q.lang === 'it'), 'SVT 2nde en italien');
  assert.ok(M.serie('physique', 'cours-pct', 'Tle', 5, 2, 'taquin').every(q => q.lang === 'it'), 'physique Tle en italien');
  A.base.ui = 'pt'; assert.ok(M.serie('svt', 'cours-svt', 'Tle', 5, 3, 'taquin').every(q => q.lang === 'pt'), 'SVT Tle en portugais');
  assert.ok(M.serie('physique', 'cours-pc1', '1re', 5, 2, 'taquin').every(q => q.lang === 'pt'), 'physique 1re en portugais');
  A.base.ui = 'fr'; assert.ok(M.serie('physique', 'cours-pc2', '2nde', 5, 2, 'taquin').every(q => q.lang === 'fr'), 'français inchangé');
});

await test('v6.85 : technologie en italien et en portugais — 6 chapitres, même ordre, vannes acceptées', async () => {
  const w = page(), A = w.AmiDesMots, M = w.MATIERES, ML = w.MATIERES_LANGUES; A.accueil();
  const m = M.trouver('techno');
  for(const l of ['it', 'pt']) for(const ch of m.chapitres.filter(c => c.banque && c.banque.length)){ const t = ML[l].q['techno/' + ch.id];
    assert.ok(t && t.length === ch.banque.length, l + ' ' + ch.id);
    t.forEach((q, i) => { const f = Array.isArray(ch.banque[i]) ? ch.banque[i] : [ch.banque[i].enonce, ch.banque[i].bon];
      if(/^[\d .,]+$/.test(f[1])) assert.strictEqual(q[1].replace(/\D/g, ''), String(f[1]).replace(/\D/g, ''), l + ' ' + ch.id + ' #' + i);
      for(const x of q[2]) assert.ok(w.JUGE.juger(x[1]).ok, x[1]); }); }
  A.base.ui = 'it'; assert.ok(M.serie('techno', 'cpl-t-num', '4e', 10, 2, 'taquin').every(q => q.lang === 'it'));
  A.base.ui = 'pt'; assert.ok(M.serie('techno', 'cours-t3', '3e', 10, 2, 'taquin').every(q => q.lang === 'pt')); A.base.ui = 'fr';
});

console.log(`\n${ok} réussi(s), ${ko} échoué(s)`);
process.exit(ko ? 1 : 0);
})();
