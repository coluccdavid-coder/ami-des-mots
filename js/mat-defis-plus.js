// Ami des mots — v13.53 : 🚀 Défis étoffés — pour chaque classe du CM1 à la terminale, deux défis de plus : 🧩 logique
// (suites, dénombrement, multiples) et 🔬 sciences (conversions, vitesse, masse volumique, électricité, énergie), à l’infini,
// en 6 langues, avec une fiche par chapitre. Chaque classe a ainsi trois défis, un par trimestre.
(function(){
  'use strict';
  const M = window.MATIERES, E = window.AMI_CM1_2026, C = window.AMI_COURS; if(!M || !M.cours || !E || !M.trouver('defis')) return;
  const NON = E.NON, Qg = E.Qg, LG5 = ['en', 'es', 'de', 'it', 'pt'], S = (...a) => a;
  const ent = (r, a, b) => a + Math.floor(r() * (b - a + 1)), pick = (r, a) => a[Math.floor(r() * a.length)];
  const nb = (x, k) => { const s = String(Math.round(x * 100) / 100); return k === 1 ? s : s.replace('.', ','); };
  const pgcd = (a, b) => b ? pgcd(b, a % b) : a;
  const cal = (l, k, Q, bon, faux, R, e) => { const b = nb(bon, k); return Qg(l, Q[k], b, [...new Set(faux.map(x => nb(x, k)))].filter(x => x !== b).slice(0, 3).map(x => [x, NON[k] + R + ' ' + e]), R); };
  const NIV = ['CM1', 'CM2', '6e', '5e', '4e', '3e', '2nde', '1re', 'Tle'];

  // 🧩 Logique : le type de question est tiré parmi ceux permis à ce niveau (d = 0 pour le CM1 … 8 pour la terminale).
  const logique = d => [{ type:'gen', f:(r, l, k) => {
    const types = ['ari', 'ppcm', 'geo', 'somme', 'poignees', 'fibo', 'carres', 'facto', 'combi'].slice(0, Math.min(9, d + 3));
    const t = pick(r, types.slice(Math.max(0, types.length - 5)));
    if(t === 'ari'){ const a = ent(r, 2, 60), q = ent(r, 3, 19) * (r() < .3 ? -1 : 1), s = [0, 1, 2, 3].map(i => a + i * q), v = a + 4 * q;
      return cal(l, k, S(`Suite : ${s.join(' ; ')} ; … Terme suivant ?`, `Sequence: ${s.join('; ')}; … Next term?`, `Sucesión: ${s.join('; ')}; … ¿Término siguiente?`, `Folge: ${s.join('; ')}; … Nächstes Glied?`, `Successione: ${s.join('; ')}; … Termine successivo?`, `Sequência: ${s.join('; ')}; … Termo seguinte?`), v, [v + q, v - 1, v + 1, s[3] - q], `${s[3]} + (${q}) = ${v}.`, '🧩'); }
    if(t === 'ppcm'){ const a = ent(r, 2, 12), b0 = ent(r, 2, 15), b = b0 === a ? b0 + 1 : b0, v = a * b / pgcd(a, b);
      return cal(l, k, S(`Plus petit nombre non nul multiple de ${a} et de ${b} ?`, `Smallest non-zero number that is a multiple of both ${a} and ${b}?`, `¿Menor número no nulo múltiplo de ${a} y de ${b}?`, `Kleinstes gemeinsames Vielfaches von ${a} und ${b}?`, `Minimo comune multiplo di ${a} e ${b}?`, `Menor número não nulo múltiplo de ${a} e de ${b}?`), v, [a * b === v ? a * b + a : a * b, a + b, 2 * v, v + b], `${a} × ${b} ÷ ${pgcd(a, b)} = ${v}.`, '🔢'); }
    if(t === 'geo'){ const a = ent(r, 1, 9), q = pick(r, [2, 3, 4, 5]), s = [0, 1, 2, 3].map(i => a * q ** i), v = a * q ** 4;
      return cal(l, k, S(`Suite : ${s.join(' ; ')} ; … Terme suivant ?`, `Sequence: ${s.join('; ')}; … Next term?`, `Sucesión: ${s.join('; ')}; … ¿Término siguiente?`, `Folge: ${s.join('; ')}; … Nächstes Glied?`, `Successione: ${s.join('; ')}; … Termine successivo?`, `Sequência: ${s.join('; ')}; … Termo seguinte?`), v, [s[3] + (s[3] - s[2]), v + q, v / q * (q - 1), s[3] * (q + 1)], `${s[3]} × ${q} = ${v}.`, '✖️'); }
    if(t === 'somme'){ const n = ent(r, 10, 200), v = n * (n + 1) / 2;
      return cal(l, k, S(`1 + 2 + 3 + … + ${n} = ?`, `1 + 2 + 3 + … + ${n} = ?`, `1 + 2 + 3 + … + ${n} = ?`, `1 + 2 + 3 + … + ${n} = ?`, `1 + 2 + 3 + … + ${n} = ?`, `1 + 2 + 3 + … + ${n} = ?`), v, [n * n, n * (n - 1) / 2, v + n, n * n / 2], `${n} × ${n + 1} ÷ 2 = ${v}.`, '➕'); }
    if(t === 'poignees'){ const n = ent(r, 4, 40), v = n * (n - 1) / 2;
      return cal(l, k, S(`${n} personnes se serrent toutes la main une fois. Combien de poignées de main ?`, `${n} people all shake hands once. How many handshakes?`, `${n} personas se dan la mano una vez entre todas. ¿Cuántos apretones?`, `${n} Personen geben sich alle einmal die Hand. Wie viele Händedrücke?`, `${n} persone si stringono tutte la mano una volta. Quante strette di mano?`, `${n} pessoas apertam todas a mão uma vez. Quantos apertos de mão?`), v, [n * (n - 1), n * n, n * (n + 1) / 2, 2 * n], `${n} × ${n - 1} ÷ 2 = ${v}.`, '🤝'); }
    if(t === 'fibo'){ const a = ent(r, 1, 12), b = ent(r, 1, 12), s = [a, b]; for(let i = 0; i < 4; i++) s.push(s[s.length - 1] + s[s.length - 2]); const v = s[4] + s[5];
      return cal(l, k, S(`Chaque terme est la somme des deux précédents : ${s.join(' ; ')} ; … Terme suivant ?`, `Each term is the sum of the two before: ${s.join('; ')}; … Next term?`, `Cada término es la suma de los dos anteriores: ${s.join('; ')}; … ¿Término siguiente?`, `Jedes Glied ist die Summe der zwei vorigen: ${s.join('; ')}; … Nächstes Glied?`, `Ogni termine è la somma dei due precedenti: ${s.join('; ')}; … Termine successivo?`, `Cada termo é a soma dos dois anteriores: ${s.join('; ')}; … Termo seguinte?`), v, [s[5] + s[3], 2 * s[5], v + 1, s[5] + 1], `${s[4]} + ${s[5]} = ${v}.`, '🌀'); }
    if(t === 'carres'){ const a = ent(r, 1, 20), s = [0, 1, 2, 3].map(i => (a + i) ** 2), v = (a + 4) ** 2;
      return cal(l, k, S(`Suite : ${s.join(' ; ')} ; … Terme suivant ?`, `Sequence: ${s.join('; ')}; … Next term?`, `Sucesión: ${s.join('; ')}; … ¿Término siguiente?`, `Folge: ${s.join('; ')}; … Nächstes Glied?`, `Successione: ${s.join('; ')}; … Termine successivo?`, `Sequência: ${s.join('; ')}; … Termo seguinte?`), v, [s[3] + (s[3] - s[2]), v + 1, v - 2, (a + 5) ** 2], `${a + 4}² = ${v}.`, '🟩'); }
    if(t === 'facto'){ const n = ent(r, 3, 8), v = [1, 2, 3, 4, 5, 6, 7, 8].slice(0, n).reduce((x, y) => x * y, 1);
      return cal(l, k, S(`De combien de façons peut-on ranger ${n} livres différents sur une étagère ?`, `In how many ways can ${n} different books be arranged on a shelf?`, `¿De cuántas maneras se pueden ordenar ${n} libros distintos en un estante?`, `Auf wie viele Arten kann man ${n} verschiedene Bücher in ein Regal stellen?`, `In quanti modi si possono sistemare ${n} libri diversi su uno scaffale?`, `De quantas maneiras se podem arrumar ${n} livros diferentes numa prateleira?`), v, [n * n, n * (n - 1), 2 ** n, v / n], `${n}! = ${v}.`, '📚'); }
    const n = ent(r, 5, 14), p = ent(r, 2, 3), v = p === 2 ? n * (n - 1) / 2 : n * (n - 1) * (n - 2) / 6;
    return cal(l, k, S(`Combien d’équipes de ${p} peut-on former parmi ${n} élèves ?`, `How many teams of ${p} can be formed from ${n} pupils?`, `¿Cuántos equipos de ${p} se pueden formar con ${n} alumnos?`, `Wie viele ${p}er-Teams kann man aus ${n} Schülern bilden?`, `Quante squadre da ${p} si possono formare con ${n} alunni?`, `Quantas equipas de ${p} se podem formar com ${n} alunos?`), v, [p === 2 ? n * (n - 1) : n * (n - 1) * (n - 2), n * p, v + n, n ** p], `C(${n}, ${p}) = ${v}.`, '👥');
  } }];

  // 🔬 Sciences.
  const sciences = d => [{ type:'gen', f:(r, l, k) => {
    const types = ['km', 'kg', 'temps', 'vitesse', 'masse-vol', 'puissance', 'energie', 'cinetique', 'ohm', 'poids'].slice(0, Math.min(10, d + 3));
    const t = pick(r, types.slice(Math.max(0, types.length - 5)));
    if(t === 'km'){ const x = ent(r, 2, 95) / pick(r, [1, 10]), v = x * 1000;
      return cal(l, k, S(`${nb(x, 0)} km = ? m`, `${nb(x, 1)} km = ? m`, `${nb(x, 2)} km = ? m`, `${nb(x, 3)} km = ? m`, `${nb(x, 4)} km = ? m`, `${nb(x, 5)} km = ? m`), v, [x * 100, x * 10, x * 10000], `${nb(x, k)} × 1000 = ${nb(v, k)}.`, '📏'); }
    if(t === 'kg'){ const x = ent(r, 1, 99) * pick(r, [10, 100]), v = x / 1000;
      return cal(l, k, S(`${x} g = ? kg`, `${x} g = ? kg`, `${x} g = ? kg`, `${x} g = ? kg`, `${x} g = ? kg`, `${x} g = ? kg`), v, [x / 100, x / 10, x * 1000], `${x} ÷ 1000 = ${nb(v, k)}.`, '⚖️'); }
    if(t === 'temps'){ const h = ent(r, 1, 5), m = ent(r, 1, 59), v = h * 60 + m;
      return cal(l, k, S(`${h} h ${m} min = ? min`, `${h} h ${m} min = ? min`, `${h} h ${m} min = ? min`, `${h} h ${m} min = ? min`, `${h} h ${m} min = ? min`, `${h} h ${m} min = ? min`), v, [h * 100 + m, h * 60, v + 60], `${h} × 60 + ${m} = ${v}.`, '⏱️'); }
    if(t === 'vitesse'){ const vv = pick(r, [4, 5, 15, 20, 30, 40, 50, 60, 80, 90, 120, 300]), tt = pick(r, [0.5, 1.5, 2, 2.5, 3, 4]), dd = vv * tt;
      return cal(l, k, S(`${nb(dd, 0)} km en ${nb(tt, 0)} h : vitesse moyenne en km/h ?`, `${nb(dd, 1)} km in ${nb(tt, 1)} h: average speed in km/h?`, `${nb(dd, 2)} km en ${nb(tt, 2)} h: ¿velocidad media en km/h?`, `${nb(dd, 3)} km in ${nb(tt, 3)} h: Durchschnittsgeschwindigkeit in km/h?`, `${nb(dd, 4)} km in ${nb(tt, 4)} h: velocità media in km/h?`, `${nb(dd, 5)} km em ${nb(tt, 5)} h: velocidade média em km/h?`), vv, [dd * tt, dd + tt, vv * 2, dd - tt], `v = d / t = ${nb(dd, k)} / ${nb(tt, k)} = ${vv}.`, '🚗'); }
    if(t === 'masse-vol'){ const rho = pick(r, [0.8, 1, 1.2, 2.7, 7.8, 8.9, 11.3, 19.3]), V = ent(r, 2, 50), m = rho * V;
      return cal(l, k, S(`Un objet de ${nb(m, 0)} g a un volume de ${V} cm³. Masse volumique en g/cm³ ?`, `An object of ${nb(m, 1)} g has a volume of ${V} cm³. Density in g/cm³?`, `Un objeto de ${nb(m, 2)} g tiene un volumen de ${V} cm³. ¿Densidad en g/cm³?`, `Ein Körper von ${nb(m, 3)} g hat ein Volumen von ${V} cm³. Dichte in g/cm³?`, `Un oggetto di ${nb(m, 4)} g ha un volume di ${V} cm³. Densità in g/cm³?`, `Um objeto de ${nb(m, 5)} g tem um volume de ${V} cm³. Massa volúmica em g/cm³?`), rho, [m * V, V / m, rho * 10, m - V], `ρ = m / V = ${nb(m, k)} / ${V} = ${nb(rho, k)}.`, '🧪'); }
    if(t === 'puissance'){ const U = pick(r, [3, 6, 9, 12, 24, 230]), I = pick(r, [0.5, 1, 2, 4, 5, 10]), P = U * I;
      return cal(l, k, S(`Tension ${U} V, intensité ${nb(I, 0)} A : puissance en W ?`, `Voltage ${U} V, current ${nb(I, 1)} A: power in W?`, `Tensión ${U} V, intensidad ${nb(I, 2)} A: ¿potencia en W?`, `Spannung ${U} V, Stromstärke ${nb(I, 3)} A: Leistung in W?`, `Tensione ${U} V, intensità ${nb(I, 4)} A: potenza in W?`, `Tensão ${U} V, intensidade ${nb(I, 5)} A: potência em W?`), P, [U / I, U + I, P * 10], `P = U × I = ${U} × ${nb(I, k)} = ${nb(P, k)}.`, '💡'); }
    if(t === 'energie'){ const P = pick(r, [100, 500, 1000, 1500, 2000, 2500]), h = pick(r, [0.5, 1, 2, 3, 4, 6]), v = P * h / 1000;
      return cal(l, k, S(`Un appareil de ${P} W fonctionne ${nb(h, 0)} h. Énergie en kWh ?`, `A ${P} W appliance runs for ${nb(h, 1)} h. Energy in kWh?`, `Un aparato de ${P} W funciona ${nb(h, 2)} h. ¿Energía en kWh?`, `Ein ${P}-W-Gerät läuft ${nb(h, 3)} h. Energie in kWh?`, `Un apparecchio da ${P} W funziona ${nb(h, 4)} h. Energia in kWh?`, `Um aparelho de ${P} W funciona ${nb(h, 5)} h. Energia em kWh?`), v, [P * h, P / h / 1000, v * 10], `E = P × t = ${nb(P / 1000, k)} × ${nb(h, k)} = ${nb(v, k)}.`, '🔌'); }
    if(t === 'cinetique'){ const m = pick(r, [2, 4, 10, 50, 80, 1000]), v = pick(r, [2, 3, 4, 5, 10, 20]), E2 = m * v * v / 2;
      return cal(l, k, S(`Masse ${m} kg, vitesse ${v} m/s : énergie cinétique en J ?`, `Mass ${m} kg, speed ${v} m/s: kinetic energy in J?`, `Masa ${m} kg, velocidad ${v} m/s: ¿energía cinética en J?`, `Masse ${m} kg, Geschwindigkeit ${v} m/s: kinetische Energie in J?`, `Massa ${m} kg, velocità ${v} m/s: energia cinetica in J?`, `Massa ${m} kg, velocidade ${v} m/s: energia cinética em J?`), E2, [m * v, m * v * v, m * v / 2], `Ec = ½ m v² = ½ × ${m} × ${v}² = ${E2}.`, '🏃'); }
    if(t === 'ohm'){ const R0 = pick(r, [10, 20, 47, 100, 220, 470, 1000]), I = pick(r, [0.01, 0.02, 0.05, 0.1, 0.2]), U = R0 * I;
      return cal(l, k, S(`Résistance ${R0} Ω, intensité ${nb(I, 0)} A : tension en V ?`, `Resistance ${R0} Ω, current ${nb(I, 1)} A: voltage in V?`, `Resistencia ${R0} Ω, intensidad ${nb(I, 2)} A: ¿tensión en V?`, `Widerstand ${R0} Ω, Stromstärke ${nb(I, 3)} A: Spannung in V?`, `Resistenza ${R0} Ω, intensità ${nb(I, 4)} A: tensione in V?`, `Resistência ${R0} Ω, intensidade ${nb(I, 5)} A: tensão em V?`), U, [R0 / I, U * 10, R0 + I], `U = R × I = ${R0} × ${nb(I, k)} = ${nb(U, k)}.`, '🔋'); }
    const m = ent(r, 2, 90), g = pick(r, [9.8, 1.6, 3.7, 24.8]), P = m * g;
    return cal(l, k, S(`Masse ${m} kg, intensité de pesanteur ${nb(g, 0)} N/kg : poids en N ?`, `Mass ${m} kg, gravitational field strength ${nb(g, 1)} N/kg: weight in N?`, `Masa ${m} kg, gravedad ${nb(g, 2)} N/kg: ¿peso en N?`, `Masse ${m} kg, Fallbeschleunigung ${nb(g, 3)} N/kg: Gewichtskraft in N?`, `Massa ${m} kg, accelerazione di gravità ${nb(g, 4)} N/kg: peso in N?`, `Massa ${m} kg, aceleração da gravidade ${nb(g, 5)} N/kg: peso em N?`), P, [m / g, m + g, m], `P = m × g = ${m} × ${nb(g, k)} = ${nb(P, k)}.`, '🌍');
  } }];

  const ENS = E.ENS || {}, OUT = {}, DOM = ['Challenges', 'Retos', 'Knobeleien', 'Sfide', 'Desafios'];
  const ajout = (id, sets, niv, noms) => { const tr = {}; LG5.forEach((l, i) => { tr[l] = [noms[i + 1], null, DOM[i]]; });
    M.cours('defis', { id, nom:noms[0], dom:'Défis', niv:[niv], gen:E.generateur(sets), genLangues:LG5.slice() }, tr); ENS['defis/' + id] = sets; OUT['defis/' + id] = sets.length; };
  NIV.forEach((n, d) => {
    const c = n.toLowerCase(), aff = n === 'Tle' ? 'terminale' : n;
    ajout('defi-logique-' + c, logique(d), n, S(`Défi logique ${aff} : suites, multiples, dénombrement`, `${n} logic challenge: sequences, multiples, counting`, `Reto de lógica ${n}: sucesiones, múltiplos, recuento`, `${n}-Logikrätsel: Folgen, Vielfache, Abzählen`, `Sfida di logica ${n}: successioni, multipli, conteggio`, `Desafio de lógica ${n}: sequências, múltiplos, contagem`));
    ajout('defi-sciences-' + c, sciences(d), n, S(`Défi sciences ${aff} : conversions, vitesse, énergie, électricité`, `${n} science challenge: conversions, speed, energy, electricity`, `Reto de ciencias ${n}: conversiones, velocidad, energía, electricidad`, `${n}-Naturwissenschaftsrätsel: Umrechnungen, Geschwindigkeit, Energie, Elektrizität`, `Sfida di scienze ${n}: conversioni, velocità, energia, elettricità`, `Desafio de ciências ${n}: conversões, velocidade, energia, eletricidade`));
  });
  // Ordre : pour chaque classe, maths, logique, sciences.
  const m = M.trouver('defis'), rang = id => { const g = id.match(/^defi-(?:(logique|sciences)-)?(.+)$/); return NIV.findIndex(n => n.toLowerCase() === g[2]) * 3 + (g[1] === 'logique' ? 1 : g[1] === 'sciences' ? 2 : 0); };
  m.chapitres.sort((a, b) => rang(a.id) - rang(b.id));
  E.ENS = ENS; window.AMI_DEFIS_PLUS = OUT;

  if(!C || !C.ajouter) return;
  const NOTIONS_L = ['Suite arithmétique : on ajoute toujours le même nombre (la raison).', 'Plus petit multiple commun : a × b ÷ PGCD(a, b).', 'Suite géométrique : on multiplie toujours par le même nombre.', 'Somme 1 + 2 + … + n = n(n + 1) ÷ 2 (l’astuce du jeune Gauss).', 'Poignées de main entre n personnes : n(n − 1) ÷ 2.', 'Suite de Fibonacci : chaque terme est la somme des deux précédents.', 'Carrés parfaits : 1, 4, 9, 16… ; l’écart augmente de 2 à chaque fois.', 'Ranger n objets : n! = 1 × 2 × … × n façons.', 'Choisir p élèves parmi n sans ordre : C(n, p).'];
  const NOTIONS_S = ['1 km = 1000 m.', '1 kg = 1000 g.', '1 h = 60 min.', 'Vitesse moyenne : v = d ÷ t.', 'Masse volumique : ρ = m ÷ V (eau : 1 g/cm³).', 'Puissance électrique : P = U × I.', 'Énergie : E = P × t (en kWh si P en kW et t en h).', 'Énergie cinétique : Ec = ½ m v².', 'Loi d’Ohm : U = R × I.', 'Poids : P = m × g (g ≈ 9,8 N/kg sur Terre).'];
  NIV.forEach((n, d) => {
    const c = n.toLowerCase(), aff = n === 'Tle' ? 'terminale' : n;
    const nl = NOTIONS_L.slice(0, Math.min(9, d + 3)), ns = NOTIONS_S.slice(0, Math.min(10, d + 3));
    C.ajouter('defis/defi-logique-' + c, { titre:`Défi logique ${aff}`, essentiel:nl.slice(-5).concat(nl.length < 5 ? ['Chercher la règle avant de calculer.', 'Vérifier la règle sur tous les termes donnés.'].slice(0, 5 - nl.length) : []),
      exemple:{ enonce:'Suite : 3 ; 7 ; 11 ; 15 ; … Terme suivant ?', etapes:['Calculer les écarts : 7 − 3 = 4, 11 − 7 = 4, 15 − 11 = 4.', 'L’écart est constant : on ajoute 4.', '15 + 4 = 19.', 'Vérification : la règle marche pour tous les termes.'] },
      methode:['Chercher la règle (écart, quotient, somme…).', 'La tester sur tous les termes.', 'Appliquer la formule et vérifier l’ordre de grandeur.'], pieges:['Deviner sans vérifier la règle.', 'Compter deux fois la même poignée de main.', 'Confondre ranger (l’ordre compte) et choisir (l’ordre ne compte pas).'],
      vanne:'Plumo a trouvé la règle de la suite 1, 2, 4, 8 : « on double ». Puis il a doublé sa part de gâteau. Règle non validée par sa sœur. 🍰' });
    C.ajouter('defis/defi-sciences-' + c, { titre:`Défi sciences ${aff}`, essentiel:ns.slice(-5).concat(ns.length < 5 ? ['Toujours écrire l’unité du résultat.', 'Convertir avant de calculer.'].slice(0, 5 - ns.length) : []),
      exemple:{ enonce:'120 km en 1,5 h : vitesse moyenne ?', etapes:['Formule : v = d ÷ t.', 'Unités : km et h, donc résultat en km/h.', '120 ÷ 1,5 = 80.', 'v = 80 km/h, ordre de grandeur cohérent pour une voiture.'] },
      methode:['Écrire la formule.', 'Vérifier les unités, convertir si besoin.', 'Calculer puis contrôler l’ordre de grandeur.'], pieges:['Oublier de convertir les unités.', 'Multiplier au lieu de diviser.', 'Donner un résultat sans unité.'],
      vanne:'Plumo a calculé sa vitesse de vol : 3 km/h. Il avait oublié de décoller. 🦉' });
  });
})();
