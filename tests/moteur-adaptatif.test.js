'use strict';
// v10.53 : moteur adaptatif des matières et des maths (js/moteur-adaptatif.js).
const assert = require('node:assert/strict');
const A = require('../js/moteur-adaptatif.js');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const t0 = Date.UTC(2026, 10, 30);
// Mémoire des réponses récentes : 12 au plus, date du jour.
let m = null; for(let i = 0; i < 15; i++) m = A.noter(m, i % 3 !== 0, t0);
ok(m.r.length === 12 && m.d === '2026-11-30', 'mémoire bornée et datée');
ok(A.noter({ r:'1<script>' }, true, t0).r === '11', 'mémoire nettoyée');
// Maîtrise : neutre sans réponse, les réponses récentes comptent double.
ok(A.maitrise({ ok:0, n:0 }, null) === .5, 'neutre au départ');
ok(A.maitrise({ ok:5, n:10 }, { r:'111111' }) > A.maitrise({ ok:5, n:10 }, { r:'000000' }), 'les réponses récentes pèsent');
ok(A.intervalle(.3) === 1 && A.intervalle(.95) === 16, 'intervalles de révision');
// État : fragile, à revoir (oubli), maîtrisé.
ok(A.etat({ ok:1, n:6 }, { r:'010000', d:'2026-11-29' }, '2026-11-30').fragile, 'fragile');
const e = A.etat({ ok:18, n:20 }, { r:'111111111111', d:'2026-11-01' }, '2026-11-30');
ok(e.maitrise && e.du && e.jours === 29, 'maîtrisé mais pas revu depuis longtemps');
ok(!A.etat({ ok:18, n:20 }, { r:'1111111111', d:'2026-11-29' }, '2026-11-30').du, 'revu hier : pas encore');
// Rythme : monter, consolider, continuer.
ok(A.rythme({ r:'11111111' }) === 'monter' && A.rythme({ r:'00100100' }) === 'consolider' && A.rythme({ r:'1101' }) === 'continuer', 'rythme');
// Plan : fragile d'abord, puis l'oubli, puis le nouveau ; au plus 3.
const ch = [
  { cle:'mat:francais:accords', stats:{ ok:2, n:8 }, memo:{ r:'00100010', d:'2026-11-29' } },
  { cle:'maths:fractions', stats:{ ok:19, n:20 }, memo:{ r:'111111111111', d:'2026-10-01' } },
  { cle:'mat:histoire:revolution', stats:{ ok:9, n:10 }, memo:{ r:'1111111111', d:'2026-11-29' } }];
const p = A.plan(ch, [{ cle:'mat:svt:cellule' }, { cle:'mat:francais:accords' }], '2026-11-30');
ok(p.length === 3 && p[0].raison === 'fragile' && p[0].cle === 'mat:francais:accords' && p[1].raison === 'oubli' && p[2].raison === 'nouveau' && p[2].cle === 'mat:svt:cellule', JSON.stringify(p));
ok(!p.some(x => x.cle === 'mat:histoire:revolution'), 'un chapitre maîtrisé et revu ne revient pas');
ok(A.plan([], [], '2026-11-30').length === 0, 'rien à proposer sans données');
// Bilan global.
const b = A.bilan(ch, '2026-11-30');
ok(b.chapitres === 3 && b.reponses === 38 && b.sur20 > 10 && b.faibles[0] === 'mat:francais:accords' && b.forts.includes('maths:fractions') && b.aRevoir === 2, JSON.stringify(b));
// Répartition des questions : total respecté, les plus prioritaires en ont plus.
const r = A.repartir(p, 20);
ok(r.reduce((t, x) => t + x.n, 0) === 20 && r[0].n >= r[2].n && r.every(x => x.n >= 2), JSON.stringify(r));
ok(A.joursEntre('2026-11-01', '2026-11-30') === 29 && A.joursEntre(null, '2026-11-30') === Infinity, 'jours');
console.log('Moteur adaptatif des matières : ' + n + ' assertions réussies.');
