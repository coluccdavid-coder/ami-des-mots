// Ami des mots — v15.55 : 📌 rappels de définitions.
// Quand un exercice parle d’une notion (pour commencer : « multiple »), la définition s’affiche au-dessus de la question,
// à la première question de la série qui en parle (puis une seule fois par série), et elle est ajoutée aux leçons de maths.
// Table extensible : { cle, motif par langue, titre et texte en 6 langues }.
(function(){
  'use strict';
  const LANGS = ['fr', 'en', 'es', 'de', 'it', 'pt'];
  const DEFS = [
    { cle:'multiple',
      motif:{ fr:/(^|[^\p{L}])multiples?(?![\p{L}])/iu, en:/(^|[^\p{L}])multiples?(?![\p{L}])/iu, es:/(^|[^\p{L}])múltiplos?(?![\p{L}])/iu,
        de:/vielfache[sn]?(?![\p{L}])/iu, it:/(^|[^\p{L}])multipl[oi](?![\p{L}])/iu, pt:/(^|[^\p{L}])múltiplos?(?![\p{L}])/iu },
      titre:['📌 Rappel : un multiple', '📌 Reminder: a multiple', '📌 Recuerda: un múltiplo', '📌 Erinnerung: ein Vielfaches', '📌 Promemoria: un multiplo', '📌 Lembrete: um múltiplo'],
      texte:['Un multiple d’un nombre, c’est ce nombre multiplié par un nombre entier. Les multiples de 6 sont 0, 6, 12, 18, 24… (6 × 0, 6 × 1, 6 × 2, 6 × 3…). Quand 18 est un multiple de 6, on dit aussi que 18 est divisible par 6 et que 6 est un diviseur de 18.',
        'A multiple of a number is that number multiplied by a whole number. The multiples of 6 are 0, 6, 12, 18, 24… (6 × 0, 6 × 1, 6 × 2, 6 × 3…). When 18 is a multiple of 6, we also say that 18 is divisible by 6 and that 6 is a factor of 18.',
        'Un múltiplo de un número es ese número multiplicado por un número entero. Los múltiplos de 6 son 0, 6, 12, 18, 24… (6 × 0, 6 × 1, 6 × 2, 6 × 3…). Cuando 18 es múltiplo de 6, también se dice que 18 es divisible entre 6 y que 6 es un divisor de 18.',
        'Ein Vielfaches einer Zahl ist diese Zahl mal eine ganze Zahl. Vielfache von 6 sind 0, 6, 12, 18, 24… (6 · 0, 6 · 1, 6 · 2, 6 · 3…). Wenn 18 ein Vielfaches von 6 ist, sagt man auch: 18 ist durch 6 teilbar, und 6 ist ein Teiler von 18.',
        'Un multiplo di un numero è quel numero moltiplicato per un numero intero. I multipli di 6 sono 0, 6, 12, 18, 24… (6 × 0, 6 × 1, 6 × 2, 6 × 3…). Quando 18 è multiplo di 6, si dice anche che 18 è divisibile per 6 e che 6 è un divisore di 18.',
        'Um múltiplo de um número é esse número multiplicado por um número inteiro. Os múltiplos de 6 são 0, 6, 12, 18, 24… (6 × 0, 6 × 1, 6 × 2, 6 × 3…). Quando 18 é múltiplo de 6, também se diz que 18 é divisível por 6 e que 6 é um divisor de 18.'],
      // Leçons de maths où la définition est ajoutée à l’essentiel, en plus de toute leçon qui emploie le mot.
      lecons:['6-divisibilite', '6-fractions-multiples', '5-premiers', '5-decomposition', '3-arithmetique', 'CE1-multiplication', 'CE2-multiplication', 'CM1-multiplication', 'CM1-division', 'CM2-division', '6-division-euclidienne', 'ME-arithmetique'] }
  ];
  const langue = l => { l = String(l || 'fr').slice(0, 2); return LANGS.includes(l) ? l : 'fr'; };

  // La définition utile à une question (ou null) ; deja = clés déjà montrées dans la série.
  function pour(q, lang, deja){
    if(!q) return null; const l = langue(q.lang || lang), i = LANGS.indexOf(l);
    const txt = [q.consigne, q.enonce, q.bon].concat((q.faux || []).map(f => f && (f.en || f.v || f[0]))).filter(Boolean).join(' ');
    for(const d of DEFS){ if(deja && deja.has(d.cle)) continue; if(d.motif[l].test(txt)) return { cle:d.cle, titre:d.titre[i] || d.titre[0], texte:d.texte[i] || d.texte[0] }; }
    return null;
  }

  // Les leçons : ajoute la définition française à l’essentiel des fiches de maths concernées.
  function lecons(){
    const C = window.AMI_COURS; if(!C || !C.F) return 0; let n = 0;
    for(const d of DEFS){ const ligne = 'Définition — ' + d.texte[0];
      for(const [cle, f] of Object.entries(C.F)){ if(!/^maths\//.test(cle) || !f || !Array.isArray(f.essentiel) || f.essentiel.includes(ligne)) continue;
        const id = cle.slice(6), parle = d.motif.fr.test([f.titre].concat(f.essentiel, f.methode || [], f.pieges || []).join(' '));
        if(d.lecons.includes(id) || parle){ f.essentiel.unshift(ligne); n++; } } }
    return n;
  }
  const n = lecons();
  window.AMI_RAPPELS = { DEFS, pour, lecons, nbLecons:n };
})();
