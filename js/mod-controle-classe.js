// Ami des mots — v15.50 : 🧾 « Contrôle comme en classe » — maths de la 6e à la 3e, pour chaque trimestre et en bilan de l’année.
// v15.51 : étendu à toutes les classes (CP → terminale) et à toutes les matières scolaires qui ont « Mes trimestres » (voir forme()).
//   Primaire : 15 problèmes de plus écrits ici ; lycée et autres matières : un exercice d’approfondissement sur un chapitre du trimestre.
// Inspiré de la forme des vrais contrôles de collège (sujets publiés en ligne par des établissements) : rien n’en est recopié,
// tout est écrit ici. Ce qu’on reprend, c’est la forme :
//   • une copie : classe, trimestre, durée, calculatrice ; on répond dans l’ordre qu’on veut, puis on rend la copie ;
//   • un barème sur 20, exercice par exercice : A. Automatismes (6 × 1 pt), B. Vrai ou faux, justifié (3 × 2 pts),
//     C. Problème : une situation concrète en 4 questions enchaînées (4 × 2 pts) ;
//   • pendant le contrôle : ni vanne ni correction ; à la fin, la note par exercice et le corrigé détaillé avec le barème.
// Parties A et B : questions calculées du coin maths, sur les chapitres du trimestre (même répartition que « Mes trimestres »).
// Partie C : 12 problèmes écrits pour ce module (un par trimestre et par classe), aux nombres tirés au hasard à chaque copie.
// La note reste sur l’appareil (mathsControleClasse), comme les autres notes ; rien n’est envoyé, aucune IA.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  M.textes({
    '🧾 Contrôle comme en classe':['🧾 Test like in class', '🧾 Control como en clase', '🧾 Arbeit wie in der Klasse', '🧾 Verifica come in classe', '🧾 Teste como na aula'],
    'Une vraie copie : barème sur 20, automatismes, vrai ou faux justifié, un problème en plusieurs étapes, corrigé détaillé à la fin.':['A real test paper: marked out of 20, quick questions, true or false with a reason, a multi-step problem, full corrections at the end.', 'Una hoja de examen de verdad: nota sobre 20, automatismos, verdadero o falso justificado, un problema en varias etapas, corrección detallada al final.', 'Eine echte Klassenarbeit: 20 Punkte, Grundaufgaben, wahr oder falsch mit Begründung, eine mehrstufige Aufgabe, ausführliche Korrektur am Ende.', 'Una vera verifica: punteggio su 20, automatismi, vero o falso motivato, un problema in più fasi, correzione dettagliata alla fine.', 'Um teste a sério: cotação em 20, automatismos, verdadeiro ou falso justificado, um problema em várias etapas, correção detalhada no fim.'],
    'Classe : {0}':['Class: {0}', 'Curso: {0}', 'Klasse: {0}', 'Classe: {0}', 'Ano: {0}'],
    'Durée : {0} minutes':['Time: {0} minutes', 'Duración: {0} minutos', 'Dauer: {0} Minuten', 'Durata: {0} minuti', 'Duração: {0} minutos'],
    'Partie A sans calculatrice ; parties B et C : calculatrice autorisée.':['Part A without a calculator; parts B and C: calculator allowed.', 'Parte A sin calculadora; partes B y C: calculadora permitida.', 'Teil A ohne Taschenrechner; Teile B und C: Taschenrechner erlaubt.', 'Parte A senza calcolatrice; parti B e C: calcolatrice consentita.', 'Parte A sem calculadora; partes B e C: calculadora permitida.'],
    'Les exercices sont indépendants et peuvent être traités dans l’ordre de ton choix. Pas de vanne ni de correction pendant le contrôle.':['The exercises are independent and can be done in any order. No teasing and no corrections during the test.', 'Los ejercicios son independientes y puedes hacerlos en el orden que quieras. Ni bromas ni correcciones durante el control.', 'Die Aufgaben sind unabhängig und können in beliebiger Reihenfolge bearbeitet werden. Keine Sprüche und keine Korrektur während der Arbeit.', 'Gli esercizi sono indipendenti e puoi farli nell’ordine che preferisci. Niente battute né correzioni durante la verifica.', 'Os exercícios são independentes e podes fazê-los pela ordem que quiseres. Sem piadas nem correções durante o teste.'],
    'Exercice A — Automatismes ({0} points)':['Exercise A — Quick questions ({0} points)', 'Ejercicio A — Automatismos ({0} puntos)', 'Aufgabe A — Grundaufgaben ({0} Punkte)', 'Esercizio A — Automatismi ({0} punti)', 'Exercício A — Automatismos ({0} pontos)'],
    'Exercice B — Vrai ou faux ? Justifie ({0} points)':['Exercise B — True or false? Give a reason ({0} points)', 'Ejercicio B — ¿Verdadero o falso? Justifica ({0} puntos)', 'Aufgabe B — Wahr oder falsch? Begründe ({0} Punkte)', 'Esercizio B — Vero o falso? Motiva ({0} punti)', 'Exercício B — Verdadeiro ou falso? Justifica ({0} pontos)'],
    'Exercice C — Problème ({0} points)':['Exercise C — Problem ({0} points)', 'Ejercicio C — Problema ({0} puntos)', 'Aufgabe C — Sachaufgabe ({0} Punkte)', 'Esercizio C — Problema ({0} punti)', 'Exercício C — Problema ({0} pontos)'],
    '1 point par question.':['1 point per question.', '1 punto por pregunta.', '1 Punkt pro Frage.', '1 punto per domanda.', '1 ponto por pergunta.'],
    'Pour chaque affirmation : 1 point pour vrai ou faux, 1 point pour la bonne justification.':['For each statement: 1 point for true or false, 1 point for the right reason.', 'Para cada afirmación: 1 punto por verdadero o falso, 1 punto por la justificación correcta.', 'Für jede Aussage: 1 Punkt für wahr oder falsch, 1 Punkt für die richtige Begründung.', 'Per ogni affermazione: 1 punto per vero o falso, 1 punto per la giusta motivazione.', 'Para cada afirmação: 1 ponto por verdadeiro ou falso, 1 ponto pela justificação certa.'],
    '2 points par question.':['2 points per question.', '2 puntos por pregunta.', '2 Punkte pro Frage.', '2 punti per domanda.', '2 pontos por pergunta.'],
    'Affirmation {0}':['Statement {0}', 'Afirmación {0}', 'Aussage {0}', 'Affermazione {0}', 'Afirmação {0}'],
    'Affirmation : la réponse est « {0} ».':['Statement: the answer is “{0}”.', 'Afirmación: la respuesta es «{0}».', 'Aussage: Die Antwort ist „{0}“.', 'Affermazione: la risposta è «{0}».', 'Afirmação: a resposta é «{0}».'],
    'Vrai':['True', 'Verdadero', 'Wahr', 'Vero', 'Verdadeiro'],
    'Faux':['False', 'Falso', 'Falsch', 'Falso', 'Falso'],
    'Justification : la bonne réponse est…':['Reason: the right answer is…', 'Justificación: la respuesta correcta es…', 'Begründung: Die richtige Antwort ist …', 'Motivazione: la risposta giusta è…', 'Justificação: a resposta certa é…'],
    '📤 Rendre ma copie':['📤 Hand in my paper', '📤 Entregar mi examen', '📤 Arbeit abgeben', '📤 Consegna la verifica', '📤 Entregar o teste'],
    'Tu n’as pas répondu à {0} question(s). Rendre quand même ?':['You have not answered {0} question(s). Hand in anyway?', 'No has respondido {0} pregunta(s). ¿Entregar de todos modos?', 'Du hast {0} Frage(n) nicht beantwortet. Trotzdem abgeben?', 'Non hai risposto a {0} domanda/e. Consegnare comunque?', 'Não respondeste a {0} pergunta(s). Entregar mesmo assim?'],
    'Temps restant : {0}':['Time left: {0}', 'Tiempo restante: {0}', 'Verbleibende Zeit: {0}', 'Tempo rimasto: {0}', 'Tempo restante: {0}'],
    '⏱️ Temps écoulé : la copie a été ramassée.':['⏱️ Time is up: your paper has been collected.', '⏱️ Se acabó el tiempo: se ha recogido el examen.', '⏱️ Die Zeit ist um: Die Arbeit wurde eingesammelt.', '⏱️ Tempo scaduto: la verifica è stata ritirata.', '⏱️ O tempo acabou: o teste foi recolhido.'],
    'Ta note':['Your mark', 'Tu nota', 'Deine Note', 'Il tuo voto', 'A tua nota'],
    'Détail par exercice':['Breakdown by exercise', 'Detalle por ejercicio', 'Punkte pro Aufgabe', 'Dettaglio per esercizio', 'Detalhe por exercício'],
    '📋 Corrigé et barème':['📋 Corrections and marking', '📋 Corrección y baremo', '📋 Lösung und Bewertung', '📋 Correzione e punteggio', '📋 Correção e cotação'],
    'Ta réponse :':['Your answer:', 'Tu respuesta:', 'Deine Antwort:', 'La tua risposta:', 'A tua resposta:'],
    'Bonne réponse :':['Correct answer:', 'Respuesta correcta:', 'Richtige Antwort:', 'Risposta corretta:', 'Resposta certa:'],
    'Pas de réponse.':['No answer.', 'Sin respuesta.', 'Keine Antwort.', 'Nessuna risposta.', 'Sem resposta.'],
    '{0} / {1} pt':['{0} / {1} pt', '{0} / {1} pt', '{0} / {1} P.', '{0} / {1} pt', '{0} / {1} pt'],
    'Chapitres à revoir :':['Chapters to review:', 'Temas para repasar:', 'Zu wiederholende Kapitel:', 'Capitoli da ripassare:', 'Capítulos para rever:'],
    'Rien à revoir : bravo, la copie est solide.':['Nothing to review: well done, a solid paper.', 'Nada que repasar: enhorabuena, un examen sólido.', 'Nichts zu wiederholen: Bravo, eine starke Arbeit.', 'Niente da ripassare: brava/o, una verifica solida.', 'Nada para rever: parabéns, um teste sólido.'],
    '🔁 Une autre copie':['🔁 Another paper', '🔁 Otro examen', '🔁 Noch eine Arbeit', '🔁 Un’altra verifica', '🔁 Outro teste'],
    'Contrôle comme en classe : dernière note {0}/20 · meilleure {1}/20':['Test like in class: last mark {0}/20 · best {1}/20', 'Control como en clase: última nota {0}/20 · mejor {1}/20', 'Arbeit wie in der Klasse: letzte Note {0}/20 · beste {1}/20', 'Verifica come in classe: ultimo voto {0}/20 · migliore {1}/20', 'Teste como na aula: última nota {0}/20 · melhor {1}/20'],
    'Le problème est rédigé en français, comme dans les classes françaises.':['The problem is written in French, as in French classrooms.', 'El problema está redactado en francés, como en las clases francesas.', 'Die Sachaufgabe ist auf Französisch, wie in französischen Klassen.', 'Il problema è scritto in francese, come nelle classi francesi.', 'O problema está escrito em francês, como nas turmas francesas.'],
    '1er trimestre':['1st term', '1.er trimestre', '1. Trimester', '1º trimestre', '1.º período'],
    '2e trimestre':['2nd term', '2.º trimestre', '2. Trimester', '2º trimestre', '2.º período'],
    '3e trimestre':['3rd term', '3.er trimestre', '3. Trimester', '3º trimestre', '3.º período'],
    'Bilan de l’année':['End of year', 'Balance del año', 'Jahresbilanz', 'Bilancio dell’anno', 'Balanço do ano'],
    // v15.51 : toutes les classes, toutes les matières
    'Exercice A — Questions de cours ({0} points)':['Exercise A — Knowledge questions ({0} points)', 'Ejercicio A — Preguntas de lección ({0} puntos)', 'Aufgabe A — Wissensfragen ({0} Punkte)', 'Esercizio A — Domande di teoria ({0} punti)', 'Exercício A — Perguntas de matéria ({0} pontos)'],
    'Exercice C — Approfondissement ({0} points)':['Exercise C — Going further ({0} points)', 'Ejercicio C — Profundización ({0} puntos)', 'Aufgabe C — Vertiefung ({0} Punkte)', 'Esercizio C — Approfondimento ({0} punti)', 'Exercício C — Aprofundamento ({0} pontos)'],
    'Sans calculatrice.':['No calculator.', 'Sin calculadora.', 'Ohne Taschenrechner.', 'Senza calcolatrice.', 'Sem calculadora.'],
    'Sans document : tout se fait de mémoire.':['No notes allowed: everything from memory.', 'Sin apuntes: todo de memoria.', 'Ohne Unterlagen: alles aus dem Gedächtnis.', 'Senza appunti: tutto a memoria.', 'Sem apontamentos: tudo de memória.'],
    'Une vraie copie : barème sur 20, automatismes, vrai ou faux justifié, un exercice d’approfondissement, corrigé détaillé à la fin.':['A real test paper: marked out of 20, quick questions, true or false with a reason, a going-further exercise, detailed corrections at the end.', 'Un examen de verdad: nota sobre 20, automatismos, verdadero o falso justificado, un ejercicio de profundización y corrección detallada al final.', 'Eine echte Klassenarbeit: Note auf 20, Grundaufgaben, wahr oder falsch mit Begründung, eine Vertiefungsaufgabe, ausführliche Lösung am Ende.', 'Una vera verifica: voto su 20, automatismi, vero o falso motivato, un esercizio di approfondimento, correzione dettagliata alla fine.', 'Um teste a sério: nota em 20, automatismos, verdadeiro ou falso justificado, um exercício de aprofundamento, correção detalhada no fim.'],
    'Une vraie copie : barème sur 20, questions rapides et un problème, corrigé détaillé à la fin.':['A real test paper: marked out of 20, quick questions and a problem, detailed corrections at the end.', 'Un examen de verdad: nota sobre 20, preguntas rápidas y un problema, corrección detallada al final.', 'Eine echte Klassenarbeit: Note auf 20, kurze Fragen und eine Sachaufgabe, ausführliche Lösung am Ende.', 'Una vera verifica: voto su 20, domande rapide e un problema, correzione dettagliata alla fine.', 'Um teste a sério: nota em 20, perguntas rápidas e um problema, correção detalhada no fim.'],
    'Une vraie copie : barème sur 20, questions de cours, vrai ou faux justifié, un exercice d’approfondissement, corrigé détaillé à la fin.':['A real test paper: marked out of 20, knowledge questions, true or false with a reason, a going-further exercise, detailed corrections at the end.', 'Un examen de verdad: nota sobre 20, preguntas de lección, verdadero o falso justificado, un ejercicio de profundización y corrección detallada al final.', 'Eine echte Klassenarbeit: Note auf 20, Wissensfragen, wahr oder falsch mit Begründung, eine Vertiefungsaufgabe, ausführliche Lösung am Ende.', 'Una vera verifica: voto su 20, domande di teoria, vero o falso motivato, un esercizio di approfondimento, correzione dettagliata alla fine.', 'Um teste a sério: nota em 20, perguntas de matéria, verdadeiro ou falso justificado, um exercício de aprofundamento, correção detalhada no fim.'],
    'Une vraie copie : barème sur 20, questions de cours et un exercice d’approfondissement, corrigé détaillé à la fin.':['A real test paper: marked out of 20, knowledge questions and a going-further exercise, detailed corrections at the end.', 'Un examen de verdad: nota sobre 20, preguntas de lección y un ejercicio de profundización, corrección detallada al final.', 'Eine echte Klassenarbeit: Note auf 20, Wissensfragen und eine Vertiefungsaufgabe, ausführliche Lösung am Ende.', 'Una vera verifica: voto su 20, domande di teoria e un esercizio di approfondimento, correzione dettagliata alla fine.', 'Um teste a sério: nota em 20, perguntas de matéria e um exercício de aprofundamento, correção detalhada no fim.']
  });

  // ── Petits outils de rédaction ──
  const grp = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
  const f = (x, d) => { const v = Math.round(x * 10 ** (d == null ? 2 : d)) / 10 ** (d == null ? 2 : d); const [e, dec] = String(Math.abs(v)).split('.'); return (v < 0 ? '−' : '') + grp(e) + (dec ? ',' + dec : ''); };
  const eu = x => f(x) + ' €', SUP = { '-':'⁻', 0:'⁰', 1:'¹', 2:'²', 3:'³', 4:'⁴', 5:'⁵', 6:'⁶', 7:'⁷', 8:'⁸', 9:'⁹' };
  const exp = n => String(n).split('').map(c => SUP[c] || c).join('');
  const pgcd = (a, b) => b ? pgcd(b, a % b) : a;
  const facteurs = n => { const o = []; for(let p = 2; n > 1; p++) while(n % p === 0){ o.push(p); n /= p; } return o; };
  const ecrireFacteurs = l => { const c = {}; l.forEach(p => c[p] = (c[p] || 0) + 1); return Object.keys(c).map(Number).sort((a, b) => a - b).map(p => p + (c[p] > 1 ? exp(c[p]) : '')).join(' × '); };
  const hm = m => Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0');
  const Q = (q, bon, faux, expl) => ({ q, bon, faux, expl });
  // Si deux pièges tombent sur la même valeur (nombres tirés au hasard), on en fabrique d’autres, plausibles, à partir de la bonne réponse.
  function completer(bon, faux){
    const out = [...new Set(faux.filter(x => x && x !== bon))], m = /^(.*?)(−?)(\d[\d\u202f]*(?:,\d+)?)(.*)$/.exec(bon);
    if(m){ const v = (m[2] ? -1 : 1) * Number(m[3].replace(/\u202f/g, '').replace(',', '.')), avant = m[1], suite = m[4], dec = (m[3].split(',')[1] || '').length;
      for(const w of [v * 2, v + 1, v - 1, v * 10, v / 2, v + 10, v - 10, v + 5]){ if(out.length >= 3) break; if(!Number.isFinite(w) || w === v) continue; const x = avant + f(w, Math.max(dec, Number.isInteger(w) ? 0 : 2)) + suite; if(x !== bon && !out.includes(x)) out.push(x); } }
    return out.slice(0, 3);
  }

  // ── Partie C : un problème par classe et par trimestre (nombres tirés au hasard à chaque copie) ──
  const PROBLEMES = {
    // v15.51 : primaire — CP et CE1 : 5 questions (pas de vrai/faux justifié à cet âge) ; CE2 → CM2 : 4 questions.
    'CP':{
      T1:{ chap:['CP-additions-10', 'CP-soustractions-10', 'CP-complements-10', 'CP-comparer', 'CP-dizaines-unites'], titre:'Le goûter de la classe', f:c => {
        const a = c([2, 3, 4]), b = c([1, 2, 3]), s = a + b, m = c([1, 2]), n = c([3, 5, 6]), p = c([4, 7, 8]), u = c([3, 4, 6, 7]);
        const [g, pt] = n > p ? ['Lina', 'Tom'] : ['Tom', 'Lina'];
        return { contexte:'Pour le goûter, la maîtresse apporte ' + a + ' pommes et ' + b + ' poires.', qs:[
          Q('Combien de fruits la maîtresse apporte-t-elle en tout ?', String(s), [String(s + 1), String(s - 1), String(a)], a + ' + ' + b + ' = ' + s + '.'),
          Q('Les enfants mangent ' + m + ' fruits. Combien de fruits reste-t-il ?', String(s - m), [String(s + m), String(s), String(s - m - 1)], s + ' − ' + m + ' = ' + (s - m) + '.'),
          Q('Il faudrait 10 fruits pour toute la classe. Combien en manque-t-il au départ ?', String(10 - s), [String(s), String(10 - s + 1), String(10)], s + ' + ' + (10 - s) + ' = 10 : il manque ' + (10 - s) + ' fruits.'),
          Q('Lina apporte ' + n + ' gâteaux et Tom en apporte ' + p + '. Qui en apporte le plus ?', g, [pt, 'Ils en apportent autant', 'On ne peut pas savoir'], Math.max(n, p) + ' est plus grand que ' + Math.min(n, p) + ' : c’est ' + g + '.'),
          Q('Dans la boîte, il y a 1 paquet de 10 biscuits et ' + u + ' biscuits tout seuls. Combien de biscuits en tout ?', String(10 + u), [String(1 + u), String(u), String(11 + u)], '1 dizaine et ' + u + ' unités : 10 + ' + u + ' = ' + (10 + u) + '.')
        ] }; } },
      T2:{ chap:['CP-monnaie', 'CP-additions-20', 'CP-soustractions-20', 'CP-doubles-moities', 'CP-plus-moins-10'], titre:'Au marché', f:c => {
        const a = c([2, 3, 4]), b = c([3, 5]), n = c([13, 15, 17]), h = c([4, 6, 8]);
        return { contexte:'Au marché, une pomme coûte ' + a + ' € et un melon coûte ' + b + ' €.', qs:[
          Q('Combien coûtent une pomme et un melon ensemble ?', (a + b) + ' €', [(a + b + 1) + ' €', (b - a) + ' €', (a * b) + ' €'], a + ' + ' + b + ' = ' + (a + b) + ' €.'),
          Q('Sam paie la pomme et le melon avec un billet de 10 €. Combien lui rend-on ?', (10 - a - b) + ' €', [(a + b) + ' €', (10 - a - b + 1) + ' €', '10 €'], '10 − ' + (a + b) + ' = ' + (10 - a - b) + ' €.'),
          Q('Sam achète 2 pommes. Combien paie-t-il ?', (2 * a) + ' €', [(a + 2) + ' €', a + ' €', (2 * a + 1) + ' €'], 'Le double de ' + a + ' : ' + a + ' + ' + a + ' = ' + (2 * a) + ' €.'),
          Q('Le marchand a ' + n + ' melons. Il en vend 10. Combien en reste-t-il ?', String(n - 10), [String(n + 10), String(n - 1), String(10)], n + ' − 10 = ' + (n - 10) + ' : on enlève une dizaine.'),
          Q('Il partage ' + h + ' œufs dans 2 paniers, autant dans chaque panier. Combien d’œufs dans chaque panier ?', String(h / 2), [String(h * 2), String(h - 2), String(h / 2 + 1)], 'La moitié de ' + h + ' est ' + (h / 2) + ' car ' + (h / 2) + ' + ' + (h / 2) + ' = ' + h + '.')
        ] }; } },
      T3:{ chap:['CP-heures', 'CP-problemes-comparer', 'CP-problemes', 'CP-jours', 'CP-longueurs'], titre:'La sortie au parc', f:c => {
        const h = c([8, 9, 10]), t = c([7, 8, 9]), e = c([3, 4, 5]), g = c([11, 12, 13]), fi = c([10, 12, 14]), J = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'], j = c([1, 2, 3]), k = c([4, 5, 6]);
        return { contexte:'La classe part en sortie au parc. Il y a ' + g + ' garçons et ' + fi + ' filles.', qs:[
          Q('Combien d’enfants partent en sortie ?', String(g + fi), [String(g + fi + 1), String(fi - g === 0 ? g + fi - 1 : Math.abs(fi - g)), String(g + fi - 10)], g + ' + ' + fi + ' = ' + (g + fi) + '.'),
          Q('Le car part à ' + h + ' heures. Le trajet dure 1 heure. À quelle heure arrive-t-il ?', (h + 1) + ' h', [(h - 1) + ' h', h + ' h', (h + 2) + ' h'], h + ' h + 1 heure = ' + (h + 1) + ' h.'),
          Q('Le toboggan mesure ' + t + ' m et l’échelle mesure ' + e + ' m. Combien de mètres de plus mesure le toboggan ?', (t - e) + ' m', [(t + e) + ' m', (t - e + 1) + ' m', t + ' m'], t + ' − ' + e + ' = ' + (t - e) + ' m.'),
          Q('La sortie a lieu un ' + J[j] + '. Quel jour serons-nous le lendemain ?', J[j + 1], [J[j - 1], J[j + 2], J[6]], 'Après ' + J[j] + ' vient ' + J[j + 1] + '.'),
          Q('Chaque enfant d’un groupe de ' + k + ' reçoit 2 bonbons. Combien de bonbons pour tout le groupe ?', String(2 * k), [String(k + 2), String(k), String(2 * k + 2)], k + ' fois 2 : ' + Array(k).fill(2).join(' + ') + ' = ' + (2 * k) + '.')
        ] }; } }
    },
    'CE1':{
      T1:{ chap:['CE1-addsous', 'CE1-nombres', 'CE1-multiplication', 'CE1-table-5', 'CE1-problemes'], titre:'La bibliothèque', f:c => {
        const a = c([124, 236, 315]), b = c([52, 63, 71]), p = c([25, 30, 40]), k = c([3, 4, 6]), [ce, di, un] = c([[3, 4, 7], [5, 0, 8], [2, 6, 1]]), e = c([6, 7, 9]);
        return { contexte:'La bibliothèque de l’école a ' + a + ' livres de contes et ' + b + ' bandes dessinées.', qs:[
          Q('Combien de livres y a-t-il en tout ?', String(a + b), [String(a + b + 10), String(a - b), String(a + b - 1)], a + ' + ' + b + ' = ' + (a + b) + '.'),
          Q('On prête ' + p + ' livres. Combien en reste-t-il à la bibliothèque ?', String(a + b - p), [String(a + b + p), String(a + b - p + 10), String(a - p)], (a + b) + ' − ' + p + ' = ' + (a + b - p) + '.'),
          Q('On range des livres sur ' + k + ' étagères, 5 livres par étagère. Combien de livres range-t-on ?', String(5 * k), [String(5 + k), String(5 * k + 5), String(10 * k)], k + ' × 5 = ' + (5 * k) + '.'),
          Q('Le numéro d’un livre a ' + ce + ' centaines, ' + di + ' dizaines et ' + un + ' unités. Quel est ce numéro ?', String(100 * ce + 10 * di + un), [String(100 * un + 10 * di + ce), String(ce + di + un), String(100 * ce + un)], ce + ' centaines = ' + (100 * ce) + ', ' + di + ' dizaines = ' + (10 * di) + ', plus ' + un + ' : ' + (100 * ce + 10 * di + un) + '.'),
          Q(e + ' élèves empruntent chacun 2 livres. Combien de livres sont empruntés ?', String(2 * e), [String(e + 2), String(e), String(2 * e + 2)], e + ' × 2 = ' + (2 * e) + '.')
        ] }; } },
      T2:{ chap:['CE1-heure', 'CE1-monnaie', 'CE1-calcul-ligne', 'CE1-suites', 'CE1-pair-comparer'], titre:'La fête de l’école', f:c => {
        const h = c([14, 15, 16]), a = c([12, 15, 18]), b = c([3, 4, 6]), x = c([35, 45, 60]), n = c([16, 18, 22]);
        return { contexte:'La fête de l’école commence à ' + h + ' h et dure 2 heures. Au stand, un ballon coûte ' + a + ' € et un sifflet ' + b + ' €.', qs:[
          Q('À quelle heure la fête se termine-t-elle ?', (h + 2) + ' h', [(h + 1) + ' h', (h + 3) + ' h', (h - 2) + ' h'], h + ' h + 2 heures = ' + (h + 2) + ' h.'),
          Q('Combien coûtent un ballon et un sifflet ?', (a + b) + ' €', [(a - b) + ' €', (a + b + 10) + ' €', (a * b) + ' €'], a + ' + ' + b + ' = ' + (a + b) + ' €.'),
          Q('On paie le ballon et le sifflet avec un billet de 50 €. Combien rend-on ?', (50 - a - b) + ' €', [(a + b) + ' €', (50 - a - b + 10) + ' €', (50 - a) + ' €'], '50 − ' + (a + b) + ' = ' + (50 - a - b) + ' €.'),
          Q('Les tickets de tombola sont numérotés de 5 en 5 : 5, 10, 15, 20… Quel numéro vient juste après ' + x + ' ?', String(x + 5), [String(x + 1), String(x + 10), String(x - 5)], 'On ajoute 5 : ' + x + ' + 5 = ' + (x + 5) + '.'),
          Q('Pour le jeu, ' + n + ' enfants font des équipes de 2. Combien d’équipes y a-t-il ?', String(n / 2), [String(n * 2), String(n - 2), String(n / 2 + 1)], n + ' est pair : ' + (n / 2) + ' équipes de 2, car ' + (n / 2) + ' + ' + (n / 2) + ' = ' + n + '.')
        ] }; } },
      T3:{ chap:['CE1-x-billes', 'CE1-x-total', 'CE1-x-doubles', 'CE1-x-ecart', 'CE1-x-repetee'], titre:'Les billes', f:c => {
        const a = c([24, 32, 46]), g = c([13, 16, 21]), p = c([8, 9, 12]), m = c([60, 70, 80]), s = c([3, 5, 6]);
        return { contexte:'À la récréation, Hugo a ' + a + ' billes.', qs:[
          Q('Hugo gagne ' + g + ' billes. Combien en a-t-il maintenant ?', String(a + g), [String(a - g), String(a + g + 10), String(a + g - 1)], a + ' + ' + g + ' = ' + (a + g) + '.'),
          Q('Ensuite, il en perd ' + p + '. Combien lui en reste-t-il ?', String(a + g - p), [String(a + g + p), String(a - p), String(a + g - p + 1)], (a + g) + ' − ' + p + ' = ' + (a + g - p) + '.'),
          Q('Sa sœur a le double du nombre de billes qu’avait Hugo au début. Combien en a-t-elle ?', String(2 * a), [String(a + 2), String(a / 2), String(2 * a + 10)], 'Le double de ' + a + ' : ' + a + ' + ' + a + ' = ' + (2 * a) + '.'),
          Q('Mia a ' + m + ' billes. Combien en a-t-elle de plus que Hugo au début ?', String(m - a), [String(m + a), String(m - a + 10), String(m)], m + ' − ' + a + ' = ' + (m - a) + '.'),
          Q('Hugo range des billes dans ' + s + ' sacs de 4 billes. Combien de billes range-t-il ?', String(4 * s), [String(4 + s), String(4 * s + 4), String(5 * s)], s + ' fois 4 billes : ' + s + ' × 4 = ' + (4 * s) + '.')
        ] }; } }
    },
    'CE2':{
      T1:{ chap:['CE2-division', 'CE2-multiplication', 'CE2-heure', 'CE2-addsous'], titre:'La classe découverte', f:c => {
        const n = c([24, 27, 30]), p = c([45, 52, 68]), [dh, dm] = c([[2, 45], [3, 15], [1, 50]]), d = 8 * 60 + 30 + dh * 60 + dm, a = c([215, 248, 306]), b = c([187, 164, 129]);
        return { contexte:'La classe de ' + n + ' élèves part trois jours en classe découverte à la montagne.', qs:[
          Q('Les élèves dorment dans des chambres de 3. Combien faut-il de chambres ?', String(n / 3), [String(n * 3), String(n - 3), String(n / 3 + 1)], n + ' ÷ 3 = ' + (n / 3) + ' car ' + (n / 3) + ' × 3 = ' + n + '.'),
          Q('Le séjour coûte ' + p + ' € par élève. Combien paient 6 élèves ?', (6 * p) + ' €', [(6 + p) + ' €', (5 * p) + ' €', (6 * p + 10) + ' €'], p + ' × 6 = ' + (6 * p) + ' €.'),
          Q('Le car part à 8 h 30. Le trajet dure ' + dh + ' h ' + String(dm).padStart(2, '0') + '. À quelle heure arrive-t-il ?', hm(d), [hm(d - 60), hm(d + 60), (8 + dh) + ' h ' + String(30 + dm).padStart(2, '0')], '8 h 30 + ' + dh + ' h = ' + (8 + dh) + ' h 30, puis + ' + dm + ' min = ' + hm(d) + '.'),
          Q('Le car roule ' + a + ' km à l’aller et ' + b + ' km au retour (par un autre chemin). Combien de kilomètres en tout ?', (a + b) + ' km', [(a - b) + ' km', (a + b + 100) + ' km', (a + b - 10) + ' km'], a + ' + ' + b + ' = ' + (a + b) + ' km.')
        ] }; } },
      T2:{ chap:['CE2-longueurs', 'CE2-contenances', 'CE2-geo-figures', 'CE2-calcul-mental'], titre:'Le potager de l’école', f:c => {
        const L = c([6, 8, 9]), l = c([3, 4, 5]), v = c([5, 8, 10]), k = c([3, 4, 6]), P = c([2, 3, 4]);
        return { contexte:'Le potager de l’école est un rectangle de ' + L + ' m sur ' + l + ' m.', qs:[
          Q('On pose une clôture tout autour du potager. Quelle longueur de clôture faut-il ?', 2 * (L + l) + ' m', [L * l + ' m', L + l + ' m', 2 * L + l + ' m'], 'Le tour du rectangle : ' + L + ' + ' + l + ' + ' + L + ' + ' + l + ' = ' + 2 * (L + l) + ' m.'),
          Q('L’arrosoir contient ' + v + ' L. On le remplit ' + k + ' fois. Combien de litres d’eau utilise-t-on ?', v * k + ' L', [v + k + ' L', v * k + 10 + ' L', v * (k - 1) + ' L'], v + ' × ' + k + ' = ' + v * k + ' L.'),
          Q('Un carré de terre a 4 côtés de même longueur et 4 angles droits. Comment s’appelle cette figure ?', 'un carré', ['un rectangle', 'un losange', 'un triangle'], 'Quatre côtés égaux ET quatre angles droits : c’est un carré (le losange n’a pas forcément d’angle droit).'),
          Q('On coupe une planche de ' + P + ' m en morceaux de 50 cm. Combien de morceaux obtient-on ?', String(2 * P), [String(P), String(P * 50), String(2 * P + 1)], P + ' m = ' + 100 * P + ' cm ; ' + 100 * P + ' ÷ 50 = ' + 2 * P + '.')
        ] }; } },
      T3:{ chap:['CE2-x-partager', 'CE2-x-reste', 'CE2-x-fraction', 'CE2-x-minutes'], titre:'La kermesse', f:c => {
        const q = c([4, 5, 6]), r = c([2, 3, 5]), n = 7 * q + r, parts = c([4, 6, 8]), m = c([15, 20, 40]);
        return { contexte:'À la kermesse, on partage ' + n + ' bonbons entre 7 enfants, autant pour chacun, le plus possible.', qs:[
          Q('Combien de bonbons chaque enfant reçoit-il ?', String(q), [String(q + 1), String(r), String(n - 7)], '7 × ' + q + ' = ' + 7 * q + ' et 7 × ' + (q + 1) + ' = ' + 7 * (q + 1) + ', c’est trop : chacun reçoit ' + q + ' bonbons.'),
          Q('Combien de bonbons reste-t-il ?', String(r), [String(q), String(r + 1), '0'], n + ' − ' + 7 * q + ' = ' + r + '.'),
          Q('Un gâteau est coupé en ' + parts + ' parts égales. On mange 1 part. Quelle fraction du gâteau a été mangée ?', '1/' + parts, [parts + '/1', '1/' + (parts - 1), (parts - 1) + '/' + parts], '1 part sur ' + parts + ' : 1/' + parts + '.'),
          Q('Le spectacle dure 1 h ' + m + ' min. Combien de minutes cela fait-il ?', 60 + m + ' min', [100 + m + ' min', 1 + m + ' min', 60 + m + 10 + ' min'], '1 h = 60 min ; 60 + ' + m + ' = ' + (60 + m) + ' min.')
        ] }; } }
    },
    'CM1':{
      T1:{ chap:['CM1-multiplication', 'CM1-division', 'CM1-fractions', 'CM1-addsous'], titre:'Le club de foot', f:c => {
        const b = c([125, 240, 316]), p = c([12, 15, 25]), n = c([96, 120, 136]), q = c([48, 60, 72]), a = c([1248, 2375, 3460]), d = c([156, 289, 412]);
        return { contexte:'Le club de foot de la ville organise un tournoi.', qs:[
          Q('Le club vend ' + b + ' billets à ' + p + ' € l’un. Quelle est la recette ?', grp(String(b * p)) + ' €', [grp(String(b + p)) + ' €', grp(String(b * p + 100)) + ' €', grp(String(b * (p - 1))) + ' €'], b + ' × ' + p + ' = ' + grp(String(b * p)) + ' €.'),
          Q(n + ' joueurs viennent en minibus de 8 places, tous remplis. Combien de minibus faut-il ?', String(n / 8), [String(n * 8), String(n / 8 + 1), String(n - 8)], n + ' ÷ 8 = ' + n / 8 + ' car ' + n / 8 + ' × 8 = ' + n + '.'),
          Q('Les 3/4 des ' + q + ' bénévoles sont des parents. Combien de bénévoles sont des parents ?', String(3 * q / 4), [String(q / 4), String(3 * q), String(q - 3)], 'Un quart : ' + q + ' ÷ 4 = ' + q / 4 + ' ; trois quarts : ' + q / 4 + ' × 3 = ' + 3 * q / 4 + '.'),
          Q('Le club avait ' + grp(String(a)) + ' adhérents l’an dernier ; il en a ' + d + ' de plus cette année. Combien en a-t-il maintenant ?', grp(String(a + d)), [grp(String(a - d)), grp(String(a + d + 100)), grp(String(a + d - 10))], grp(String(a)) + ' + ' + d + ' = ' + grp(String(a + d)) + '.')
        ] }; } },
      T2:{ chap:['CM1-x-mult-2-chiffres', 'CM1-x-quotient-reste', 'CM1-x-partager', 'CM1-x-fraction-partage'], titre:'La cantine', f:c => {
        const r = c([85, 96, 124]), j = c([12, 18, 24]), q = c([12, 15, 18]), re = c([2, 3, 4]), n = 6 * q + re, k = c([3, 5]);
        return { contexte:'La cantine de l’école prépare les repas de la semaine.', qs:[
          Q('La cantine sert ' + r + ' repas par jour pendant ' + j + ' jours. Combien de repas en tout ?', grp(String(r * j)), [grp(String(r + j)), grp(String(r * j + 10 * r)), grp(String(r * (j - 1)))], r + ' × ' + j + ' = ' + grp(String(r * j)) + '.'),
          Q('On range ' + n + ' pommes dans des cagettes de 6. Combien de cagettes pleines obtient-on ?', String(q), [String(q + 1), String(re), String(n - 6)], '6 × ' + q + ' = ' + 6 * q + ' et 6 × ' + (q + 1) + ' = ' + 6 * (q + 1) + ' : ' + q + ' cagettes pleines.'),
          Q('Combien de pommes reste-t-il hors des cagettes ?', String(re), [String(q), String(re + 1), '0'], n + ' − ' + 6 * q + ' = ' + re + '.'),
          Q('Une tarte est coupée en 8 parts égales. On en mange ' + k + '. Quelle fraction de la tarte reste-t-il ?', (8 - k) + '/8', [k + '/8', (8 - k) + '/' + k, '1/' + (8 - k)], '8 parts − ' + k + ' parts = ' + (8 - k) + ' parts sur 8 : ' + (8 - k) + '/8.')
        ] }; } },
      T3:{ chap:['CM1-x-heure-fin', 'CM1-x-duree-trajet', 'CM1-x-perimetre-rectangle', 'CM1-x-comparer-decimaux'], titre:'Le voyage scolaire', f:c => {
        const [dh, dm] = c([[2, 35], [3, 25], [1, 55]]), dep = 7 * 60 + 45, ar = dep + dh * 60 + dm, a1 = c([9 * 60 + 10, 13 * 60 + 40]), du = c([95, 130, 155]), L = c([24, 30, 36]), l = c([15, 18, 20]);
        return { contexte:'La classe de CM1 part en voyage scolaire en car.', qs:[
          Q('Le car part à 7 h 45. Le trajet dure ' + dh + ' h ' + String(dm).padStart(2, '0') + '. À quelle heure arrive-t-il ?', hm(ar), [hm(ar - 60), hm(ar + 60), (7 + dh) + ' h ' + (45 + dm)], '7 h 45 + ' + dh + ' h = ' + (7 + dh) + ' h 45, puis + ' + dm + ' min = ' + hm(ar) + '.'),
          Q('Pour une visite, le car part à ' + hm(a1) + ' et arrive à ' + hm(a1 + du) + '. Combien de temps dure le trajet ?', hm(du), [hm(du + 60), hm(du - 10), du + ' h'], 'De ' + hm(a1) + ' à ' + hm(a1 + du) + ' : ' + hm(du) + '.'),
          Q('La cour de l’hôtel est un rectangle de ' + L + ' m sur ' + l + ' m. Quel est son périmètre ?', 2 * (L + l) + ' m', [L * l + ' m', L + l + ' m', 2 * L + l + ' m'], 'Périmètre = 2 × (' + L + ' + ' + l + ') = ' + 2 * (L + l) + ' m.'),
          Q('Quatre sacs pèsent 2,4 kg ; 2,05 kg ; 2,5 kg et 2,45 kg. Quel est le sac le plus lourd ?', '2,5 kg', ['2,45 kg', '2,05 kg', '2,4 kg'], 'On compare les dixièmes : 2,5 = 2,50 ; 2,50 > 2,45 > 2,40 > 2,05.')
        ] }; } }
    },
    'CM2':{
      T1:{ chap:['CM2-proportionnalite', 'CM2-calcul-decimaux', 'CM2-fractions', 'CM2-decimaux'], titre:'Le marché du samedi', f:c => {
        const p = c([7.5, 6, 8.4]), k = c([2, 3]), a = c([2.75, 3.4, 1.85]), b = c([4.6, 2.35, 5.2]), q = c([35, 45, 60]);
        return { contexte:'Au marché du samedi, 3 kg de pommes coûtent ' + eu(p) + '.', qs:[
          Q('Combien coûtent ' + 3 * k + ' kg de pommes ?', eu(p * k), [eu(p + 3 * k), eu(p * 3 * k), eu(p * k + 1)], 3 * k + ' kg, c’est ' + k + ' fois 3 kg : ' + f(p) + ' × ' + k + ' = ' + f(p * k) + ' €.'),
          Q('Combien coûte 1 kg de pommes ?', eu(p / 3), [eu(p * 3), eu(p - 3), eu(p / 3 + 1)], f(p) + ' ÷ 3 = ' + f(p / 3) + ' €.'),
          Q('Léa achète du pain à ' + eu(a) + ' et du fromage à ' + eu(b) + '. Combien paie-t-elle ?', eu(a + b), [eu(a + b + 1), eu(b - a), eu(a + b - 0.1)], f(a) + ' + ' + f(b) + ' = ' + f(a + b) + ' € (on aligne les virgules).'),
          Q('Ce matin, les 2/5 des ' + q + ' clients ont payé par carte. Combien de clients ont payé par carte ?', String(2 * q / 5), [String(q / 5), String(2 * q), String(q - 2)], 'Un cinquième : ' + q + ' ÷ 5 = ' + q / 5 + ' ; deux cinquièmes : ' + q / 5 + ' × 2 = ' + 2 * q / 5 + '.')
        ] }; } },
      T2:{ chap:['CM2-x-recettes', 'CM2-x-multiplier-decimal', 'CM2-x-prix-unitaire', 'CM2-x-division-2-chiffres'], titre:'Les crêpes de la Chandeleur', f:c => {
        const pers = c([8, 12, 16]), lait = c([0.5, 0.75]), pr = c([3.6, 4.2, 2.4]), n = c([72, 96, 120]);
        return { contexte:'Recette pour 4 personnes : 250 g de farine, ' + f(lait) + ' L de lait, 3 œufs.', qs:[
          Q('Quelle masse de farine faut-il pour ' + pers + ' personnes ?', 250 * pers / 4 + ' g', [250 + pers + ' g', 250 * pers + ' g', 250 * pers / 4 + 50 + ' g'], pers + ' personnes, c’est ' + pers / 4 + ' fois 4 personnes : 250 × ' + pers / 4 + ' = ' + 250 * pers / 4 + ' g.'),
          Q('Quelle quantité de lait faut-il pour ' + pers + ' personnes ?', f(lait * pers / 4) + ' L', [f(lait + pers / 4) + ' L', f(lait * pers) + ' L', f(lait * pers / 4 + 0.5) + ' L'], f(lait) + ' × ' + pers / 4 + ' = ' + f(lait * pers / 4) + ' L.'),
          Q('Une boîte de 12 œufs coûte ' + eu(pr) + '. Quel est le prix d’un œuf ?', eu(pr / 12), [eu(pr * 12), eu(pr - 12 / 100), eu(pr / 10)], f(pr) + ' ÷ 12 = ' + f(pr / 12) + ' €.'),
          Q('On a fait ' + n + ' crêpes, réparties sur 24 assiettes, autant sur chacune. Combien de crêpes par assiette ?', String(n / 24), [String(n / 24 + 1), String(n - 24), String(n / 12)], n + ' ÷ 24 = ' + n / 24 + ' car 24 × ' + n / 24 + ' = ' + n + '.')
        ] }; } },
      T3:{ chap:['CM2-x-vitesse', 'CM2-x-pb-durees', 'CM2-x-aire-rectangle', 'CM2-x-possible-certain'], titre:'La course d’orientation', f:c => {
        const v = c([4, 5, 6]), [hh, txt] = c([[2, '2 h'], [3, '3 h'], [1.5, '1 h 30']]), d1 = c([9 * 60 + 15, 13 * 60 + 40]), du = c([155, 95, 130]), L = c([45, 60, 80]), l = c([30, 25, 40]);
        const [ev, rep, fx] = c([['une balise verte', 'impossible', ['certain', 'probable', 'possible']], ['une balise rouge ou bleue', 'certain', ['impossible', 'peu probable', 'possible mais pas sûr']]]);
        return { contexte:'Une course d’orientation est organisée dans le bois. Le terrain de départ est un rectangle de ' + L + ' m sur ' + l + ' m.', qs:[
          Q('Une équipe marche à ' + v + ' km/h pendant ' + txt + '. Quelle distance parcourt-elle ?', f(v * hh) + ' km', [f(v + hh) + ' km', f(v * hh + v) + ' km', f(v * Math.floor(hh)) + ' km'], 'En 1 h : ' + v + ' km ; en ' + txt + ' : ' + v + ' × ' + f(hh) + ' = ' + f(v * hh) + ' km.'),
          Q('Une équipe part à ' + hm(d1) + ' et arrive à ' + hm(d1 + du) + '. Quelle est la durée de sa course ?', hm(du), [hm(du + 60), hm(du - 15), hm(du + 15)], 'De ' + hm(d1) + ' à ' + hm(d1 + du) + ' : ' + hm(du) + '.'),
          Q('Quelle est l’aire du terrain de départ ?', grp(String(L * l)) + ' m²', [2 * (L + l) + ' m²', L + l + ' m²', grp(String(2 * L * l)) + ' m²'], 'Aire = longueur × largeur = ' + L + ' × ' + l + ' = ' + grp(String(L * l)) + ' m².'),
          Q('Un sac contient 3 balises rouges et 5 balises bleues, et rien d’autre. On tire une balise au hasard. Tirer ' + ev + ', c’est…', rep, fx, rep === 'impossible' ? 'Il n’y a aucune balise verte dans le sac : c’est impossible.' : 'Toutes les balises sont rouges ou bleues : c’est certain.')
        ] }; } }
    },
    '6e':{
      T1:{ chap:['6-proportionnalite', '6-decimaux-calcul', '6-fraction-de', '6-programme'], titre:'La kermesse du collège', f:c => {
        const k = c([3, 5, 7]), p = k / 2, n = c(k === 7 ? [4, 5] : k === 5 ? [4, 6] : [6, 8]), T = c([120, 160, 200]), v = 3 * T / 4, fr = c([30, 40, 50]);
        return { contexte:'Pour la kermesse, un ticket de jeu coûte ' + eu(p) + '. Le club a préparé ' + T + ' tickets.', qs:[
          Q('Combien coûtent ' + n + ' tickets ?', eu(n * p), [eu(n + p), eu(n * k), eu((n + 1) * p)], n + ' × ' + f(p) + ' = ' + f(n * p) + ' € (situation de proportionnalité : on multiplie le prix d’un ticket par le nombre de tickets).'),
          Q('Inès achète ces ' + n + ' tickets et paie avec un billet de 20 €. Combien lui rend-on ?', eu(20 - n * p), [eu(n * p), eu(20 + n * p), eu(20 - n * p - 1)], '20 − ' + f(n * p) + ' = ' + f(20 - n * p) + ' €.'),
          Q('Le club a vendu les trois quarts des ' + T + ' tickets. Combien de tickets ont été vendus ?', String(v), [String(T / 4), String(3 * T), String(T - 3)], 'Les 3/4 de ' + T + ' : ' + T + ' ÷ 4 × 3 = ' + v + '.'),
          Q('Programme de calcul de la recette : on multiplie le nombre de tickets vendus par ' + f(p) + ', puis on soustrait ' + fr + ' € de frais. Quelle est la recette ?', eu(v * p - fr), [eu(v * p), eu(v * p + fr), eu(T * p - fr)], v + ' × ' + f(p) + ' = ' + f(v * p) + ' ; ' + f(v * p) + ' − ' + fr + ' = ' + f(v * p - fr) + ' €.')
        ] }; } },
      T2:{ chap:['6-aire', '6-pourcentages', '6-durees', '6-conversions'], titre:'La rénovation de la salle de jeux', f:c => {
        const L = c([6, 8, 10]), l = c([4, 5]), pm = c([20, 25, 30]), tot = L * l * pm, [dh, dm] = c([[2, 30], [3, 20], [1, 50]]), fin = 8 * 60 + 45 + dh * 60 + dm;
        return { contexte:'La salle de jeux est un rectangle de ' + L + ' m sur ' + l + ' m. On change le parquet et les plinthes.', qs:[
          Q('Quelle est l’aire de la salle ?', L * l + ' m²', [2 * (L + l) + ' m²', L + l + ' m²', 2 * L * l + ' m²'], 'Aire d’un rectangle = longueur × largeur = ' + L + ' × ' + l + ' = ' + L * l + ' m².'),
          Q('Les plinthes font le tour de la salle. Quelle longueur de plinthes faut-il (sans tenir compte de la porte) ?', 2 * (L + l) + ' m', [L * l + ' m', L + l + ' m', 2 * L + l + ' m'], 'Périmètre = 2 × (' + L + ' + ' + l + ') = ' + 2 * (L + l) + ' m.'),
          Q('Le parquet coûte ' + pm + ' € le m². Le magasin fait une remise de 10 % sur le total. Combien paie-t-on ?', eu(tot * .9), [eu(tot - 10), eu(tot * .1), eu(tot)], 'Total : ' + L * l + ' × ' + pm + ' = ' + f(tot) + ' €. 10 % de ' + f(tot) + ' = ' + f(tot / 10) + ' € ; ' + f(tot) + ' − ' + f(tot / 10) + ' = ' + f(tot * .9) + ' €.'),
          Q('Les travaux commencent à 8 h 45 et durent ' + dh + ' h ' + String(dm).padStart(2, '0') + '. À quelle heure se terminent-ils ?', hm(fin), [(8 + dh) + ' h ' + String(45 + dm - 60).padStart(2, '0'), (8 + dh) + ' h ' + (45 + dm), hm(fin + 60)], '8 h 45 + ' + dh + ' h = ' + (8 + dh) + ' h 45 ; puis + ' + dm + ' min : ' + (45 + dm) + ' min = 1 h ' + String(45 + dm - 60).padStart(2, '0') + ', donc ' + hm(fin) + '.')
        ] }; } },
      T3:{ chap:['6-perimetre-cercle', '6-decimaux-produit', '6-solides', '6-encadrer'], titre:'Le jardin rond', f:c => {
        const r = c([3, 4, 5]), lg = 2 * Math.PI * r, rou = Math.ceil(lg / 2.5), p = c([3.45, 4.2, 2.75]);
        return { contexte:'Au centre de la cour, on aménage un massif de fleurs en forme de disque de rayon ' + r + ' m, entouré d’une bordure.', qs:[
          Q('Quelle est la longueur de la bordure, arrondie au dixième de mètre ? (On prend π ≈ 3,14 ou la touche π.)', f(lg, 1) + ' m', [f(Math.PI * r * r, 1) + ' m', f(Math.PI * r, 1) + ' m', 2 * r + ' m'], 'Longueur du cercle = 2 × π × r = 2 × π × ' + r + ' ≈ ' + f(lg, 1) + ' m (π × r², c’est l’aire du disque).'),
          Q('La bordure est vendue en rouleaux de 2,5 m. Combien de rouleaux faut-il au minimum ?', String(rou), [String(rou - 1), String(rou + 1), String(Math.round(lg * 2.5))], f(lg, 2) + ' ÷ 2,5 ≈ ' + f(lg / 2.5, 2) + ' : avec ' + (rou - 1) + ' rouleaux il manquerait de la bordure, il en faut donc ' + rou + '.'),
          Q('Un rouleau coûte ' + eu(p) + '. Quel est le prix total des rouleaux ?', eu(rou * p), [eu((rou - 1) * p), eu(rou + p), eu(rou * p * 10)], rou + ' × ' + f(p) + ' = ' + f(rou * p) + ' €.'),
          Q('Les fleurs sont livrées dans une caisse en forme de pavé droit. Combien a-t-elle de faces, d’arêtes et de sommets ?', '6 faces, 12 arêtes, 8 sommets', ['6 faces, 8 arêtes, 12 sommets', '8 faces, 12 arêtes, 6 sommets', '4 faces, 12 arêtes, 8 sommets'], 'Un pavé droit a 6 faces rectangulaires, 12 arêtes et 8 sommets.')
        ] }; } }
    },
    '5e':{
      T1:{ chap:['5-relatifs-difference', '5-echelle', '5-litteral-valeur', '5-moyenne'], titre:'La sortie en montagne', f:c => {
        const t0 = -c([3, 4, 5, 6]), t1 = c([5, 7, 9]), cm = c([8, 12, 14]), N = c([24, 28, 30]), notes = c([[12, 15, 9, 14], [11, 16, 13, 17], [8, 14, 15, 12]]), s = notes.reduce((a, b) => a + b, 0);
        return { contexte:'La classe part en randonnée. Le car coûte 12 € par élève, plus 150 € de forfait : le prix total est 12n + 150 euros pour n élèves.', qs:[
          Q('Au départ, il fait ' + f(t0) + ' °C ; à midi, ' + t1 + ' °C. De combien de degrés la température a-t-elle augmenté ?', (t1 - t0) + ' °C', [f(t1 + t0) + ' °C', f(t0 - t1) + ' °C', f(t1 + t0 + 2) + ' °C'], t1 + ' − (' + f(t0) + ') = ' + t1 + ' + ' + (-t0) + ' = ' + (t1 - t0) + ' °C.'),
          Q('Sur la carte au 1/25 000, le trajet mesure ' + cm + ' cm. Quelle est la distance réelle ?', f(cm * .25) + ' km', [f(cm * 25) + ' km', f(cm * 2.5) + ' km', f(cm * .025) + ' km'], cm + ' × 25 000 = ' + grp(String(cm * 25000)) + ' cm = ' + f(cm * 250) + ' m = ' + f(cm * .25) + ' km.'),
          Q('Calcule le prix total du car pour n = ' + N + ' élèves.', eu(12 * N + 150), [eu(12 + N + 150), eu(12 * (N + 150)), eu(12 * N)], '12 × ' + N + ' + 150 = ' + 12 * N + ' + 150 = ' + (12 * N + 150) + ' € (la multiplication avant l’addition).'),
          Q('Au quiz du retour, quatre élèves ont obtenu ' + notes.join(', ') + '. Quelle est la moyenne de ces notes ?', f(s / 4), [f(s / 3), String(s), f(s / 4 + 1)], '(' + notes.join(' + ') + ') ÷ 4 = ' + s + ' ÷ 4 = ' + f(s / 4) + '.')
        ] }; } },
      T2:{ chap:['5-decomposition', '5-fractions-difference', '5-equations', '5-contre-exemple'], titre:'Le club de jeux de société', f:c => {
        const N = c([60, 84, 90, 126]), fa = facteurs(N), [a, b, cc, d] = c([[1, 3, 1, 4], [1, 2, 1, 3], [2, 5, 1, 4]]), num = a * d + cc * b, den = b * d, g = pgcd(num, den), T = c([58, 66, 74]), ce = c(['0,5', '0,2', '1']);
        const faux3 = N === 60 ? ['4 × 15', '2 × 30', '2 × 3 × 10'] : N === 84 ? ['4 × 21', '2 × 42', '2 × 6 × 7'] : N === 90 ? ['9 × 10', '2 × 45', '2 × 5 × 9'] : ['2 × 63', '6 × 21', '2 × 9 × 7'];
        return { contexte:'Le club de jeux de société du collège prépare sa saison.', qs:[
          Q('Le club a ' + N + ' cartes. Décompose ' + N + ' en produit de facteurs premiers.', ecrireFacteurs(fa), faux3, N + ' = ' + fa.join(' × ') + ' = ' + ecrireFacteurs(fa) + ' : tous les facteurs doivent être des nombres premiers.'),
          Q('Une partie dure ' + a + '/' + b + ' h, la suivante ' + cc + '/' + d + ' h. Quelle durée totale, en heure ?', (num / g) + '/' + (den / g) + ' h', [(a + cc) + '/' + (b + d) + ' h', (a + cc) + '/' + (b * d) + ' h', (num / g + 1) + '/' + (den / g) + ' h'], 'Même dénominateur : ' + a + '/' + b + ' = ' + a * d + '/' + den + ' et ' + cc + '/' + d + ' = ' + cc * b + '/' + den + ', donc ' + num + '/' + den + (g > 1 ? ' = ' + num / g + '/' + den / g : '') + ' h.'),
          Q('Le club a payé ' + T + ' € pour 4 jeux identiques. Résous 4x = ' + T + ' pour trouver le prix x d’un jeu.', eu(T / 4), [eu(T - 4), eu(T * 4), eu(Math.floor(T / 4))], 'x = ' + T + ' ÷ 4 = ' + f(T / 4) + ' €. Vérification : 4 × ' + f(T / 4) + ' = ' + T + '.'),
          Q('Malo affirme : « le carré d’un nombre est toujours plus grand que ce nombre ». Quel nombre est un contre-exemple ?', ce, c([['2', '3', '10'], ['4', '5', '3']]), ce + '² = ' + (ce === '1' ? '1' : ce === '0,5' ? '0,25' : '0,04') + (ce === '1' ? ', qui n’est pas plus grand que 1.' : ', qui est plus petit que ' + ce + '.') + ' Un seul contre-exemple suffit pour prouver que l’affirmation est fausse.')
        ] }; } },
      T3:{ chap:['5-volumes', '5-conversions-volume', '5-ratio', '5-proba-equi'], titre:'L’aquarium du CDI', f:c => {
        const L = c([60, 80]), l = c([30, 40]), h = c([40, 50]), V = L * l * h, N = c([20, 25, 30, 35]);
        return { contexte:'L’aquarium du CDI est un pavé droit de ' + L + ' cm de long, ' + l + ' cm de large et ' + h + ' cm de haut.', qs:[
          Q('Quel est son volume ?', grp(String(V)) + ' cm³', [L + l + h + ' cm³', grp(String(2 * (L * l + l * h + L * h))) + ' cm³', grp(String(L * l)) + ' cm³'], 'Volume du pavé = L × l × h = ' + L + ' × ' + l + ' × ' + h + ' = ' + grp(String(V)) + ' cm³.'),
          Q('Combien de litres d’eau faut-il pour le remplir ?', f(V / 1000) + ' L', [f(V / 100) + ' L', f(V / 10) + ' L', grp(String(V * 1000)) + ' L'], '1 L = 1 dm³ = 1 000 cm³, donc ' + grp(String(V)) + ' ÷ 1 000 = ' + f(V / 1000) + ' L.'),
          Q('Il contient ' + N + ' poissons : des poissons rouges et des néons, dans le ratio 2 : 3. Combien y a-t-il de néons ?', String(3 * N / 5), [String(2 * N / 5), f(N / 3, 1), String(N - 3)], '2 + 3 = 5 parts ; une part = ' + N + ' ÷ 5 = ' + N / 5 + ' ; néons : 3 × ' + N / 5 + ' = ' + 3 * N / 5 + '.'),
          Q('On attrape un poisson au hasard. Quelle est la probabilité que ce soit un poisson rouge ?', '2/5', ['2/3', '3/5', '1/2'], 'Il y a ' + 2 * N / 5 + ' poissons rouges sur ' + N + ' : ' + 2 * N / 5 + '/' + N + ' = 2/5.')
        ] }; } }
    },
    '4e':{
      T1:{ chap:['4-pythagore', '4-equations', '4-developper', '4-notation-scientifique'], titre:'La rampe d’accès', f:c => {
        const [a, b, h] = c([[2.4, .7, 2.5], [1.2, .5, 1.3], [.8, .6, 1]]), A = c([5, 7]), C = c([2, 3]), x = c([12, 15, 20]), B = c([15, 20]), D = (A - C) * x + B, k = c([3, 4]), m = c([4, 6]), mant = c([1.2, 3.5, 4.8]), e = c([4, 5]);
        return { contexte:'Le collège installe une rampe d’accès pour les fauteuils roulants : elle monte de ' + f(b) + ' m sur une longueur au sol de ' + f(a) + ' m.', qs:[
          Q('Le sol et le mur sont perpendiculaires. Quelle est la longueur de la rampe ?', f(h) + ' m', [f(a + b) + ' m', f(Math.sqrt(a * a - b * b), 2) + ' m', f(a * a + b * b) + ' m'], 'Théorème de Pythagore : rampe² = ' + f(a) + '² + ' + f(b) + '² = ' + f(a * a) + ' + ' + f(b * b) + ' = ' + f(h * h) + ', donc rampe = √' + f(h * h) + ' = ' + f(h) + ' m.'),
          Q('Pour comparer deux devis, on résout ' + A + 'x + ' + B + ' = ' + C + 'x + ' + D + '. Quelle est la solution ?', 'x = ' + x, ['x = ' + f((D - B) / (A + C), 2), 'x = ' + f((D + B) / (A - C), 2), 'x = ' + (D - B)], A + 'x − ' + C + 'x = ' + D + ' − ' + B + ', soit ' + (A - C) + 'x = ' + (D - B) + ', donc x = ' + x + '.'),
          Q('Un panneau rectangulaire mesure ' + k + ' m sur (x + ' + m + ') m. Développe son aire ' + k + '(x + ' + m + ').', k + 'x + ' + k * m, [k + 'x + ' + m, k + 'x + ' + (k + m), 'x + ' + k * m], 'On distribue ' + k + ' : ' + k + ' × x + ' + k + ' × ' + m + ' = ' + k + 'x + ' + k * m + '.'),
          Q('Une vis de la rampe pèse ' + f(mant * 10 ** -e, 6) + ' kg. Quelle est l’écriture scientifique de cette masse ?', f(mant) + ' × 10' + exp(-e) + ' kg', [f(mant * 10) + ' × 10' + exp(-e - 1) + ' kg', f(mant) + ' × 10' + exp(e) + ' kg', f(mant) + ' × 10' + exp(-e + 1) + ' kg'], 'On décale la virgule de ' + e + ' rangs vers la droite pour obtenir ' + f(mant) + ' (entre 1 et 10) : la puissance est 10' + exp(-e) + '.')
        ] }; } },
      T2:{ chap:['4-vitesse', '4-quatrieme-proportionnelle', '4-moyenne-ponderee', '4-pythagore-reciproque'], titre:'Le cross du collège', f:c => {
        const [d, t, v] = c([[3, 20, 9], [4.5, 30, 9], [6, 24, 15], [3, 18, 10]]), [pc, pm] = c([[2, 150], [3, 200], [4, 250]]), x = c([7, 9, 11]), [n1, n2, n3] = c([[12, 15, 14], [9, 16, 13], [11, 14, 17]]), moy = (2 * n1 + n2 + 3 * n3) / 6, rect = c([true, false]), tri = rect ? c([[6, 8, 10], [5, 12, 13], [9, 12, 15]]) : c([[6, 8, 11], [5, 11, 13], [7, 10, 12]]);
        const [p, q, r] = tri;
        return { contexte:'Le cross du collège se court sur une boucle tracée sur un plan.', qs:[
          Q('Sacha parcourt ' + f(d) + ' km en ' + t + ' minutes. Quelle est sa vitesse moyenne en km/h ?', v + ' km/h', [f(d / t, 2) + ' km/h', f(d * t) + ' km/h', f(d / t * 100, 1) + ' km/h'], 'v = distance ÷ durée en heures = ' + f(d) + ' ÷ (' + t + ' ÷ 60) = ' + f(d) + ' × 60 ÷ ' + t + ' = ' + v + ' km/h.'),
          Q('Sur le plan, ' + pc + ' cm représentent ' + pm + ' m. Quelle distance réelle représentent ' + x + ' cm ?', f(x * pm / pc) + ' m', [f(x * pc / pm, 3) + ' m', f(x + pm - pc) + ' m', f(pm) + ' m'], 'Quatrième proportionnelle : ' + x + ' × ' + pm + ' ÷ ' + pc + ' = ' + f(x * pm / pc) + ' m.'),
          Q('Au classement, la note de sport compte : course ' + n1 + ' (coefficient 2), échauffement ' + n2 + ' (coefficient 1), régularité ' + n3 + ' (coefficient 3). Quelle est la moyenne pondérée ?', f(moy, 2), [f((n1 + n2 + n3) / 3, 2), f(2 * n1 + n2 + 3 * n3), f((2 * n1 + n2 + 3 * n3) / 3, 2)], '(2 × ' + n1 + ' + 1 × ' + n2 + ' + 3 × ' + n3 + ') ÷ (2 + 1 + 3) = ' + (2 * n1 + n2 + 3 * n3) + ' ÷ 6 ≈ ' + f(moy, 2) + '.'),
          Q('Un raccourci forme un triangle de côtés ' + p + ' m, ' + q + ' m et ' + r + ' m. Ce triangle est-il rectangle ?', rect ? 'Oui, car ' + p + '² + ' + q + '² = ' + r + '²' : 'Non, car ' + p + '² + ' + q + '² ≠ ' + r + '²', [rect ? 'Non, car ' + p + '² + ' + q + '² ≠ ' + r + '²' : 'Oui, car ' + p + '² + ' + q + '² = ' + r + '²', 'Oui, car ' + r + ' est le plus grand côté', 'On ne peut pas savoir sans mesurer les angles'], p + '² + ' + q + '² = ' + (p * p + q * q) + ' et ' + r + '² = ' + r * r + (rect ? ' : égalité, donc d’après la réciproque du théorème de Pythagore le triangle est rectangle.' : ' : pas d’égalité, donc le triangle n’est pas rectangle.'))
        ] }; } },
      T3:{ chap:['4-pyramide-cone', '4-cosinus', '4-notion-fonction', '4-etendue'], titre:'La cabane du club nature', f:c => {
        const a = c([3, 6]), h = c([4, 5]), V = a * a * h / 3, [AB, AC, BC] = c([[4, 5, 3], [8, 10, 6], [12, 13, 5]]), m = c([2, 3, 4]), b = c([5, 7]), x0 = -c([2, 3]), serie = c([[12, 7, 15, 9, 18, 11], [21, 14, 9, 17, 25, 12], [6, 13, 10, 4, 15, 8]]), mx = Math.max(...serie), mn = Math.min(...serie);
        return { contexte:'Le club nature construit une cabane dont le toit est une pyramide à base carrée.', qs:[
          Q('La base du toit est un carré de ' + a + ' m de côté et sa hauteur est ' + h + ' m. Quel est le volume du toit ?', f(V) + ' m³', [f(a * a * h) + ' m³', f(a * h / 3) + ' m³', f(a * a * h / 2) + ' m³'], 'Volume d’une pyramide = aire de la base × hauteur ÷ 3 = ' + a * a + ' × ' + h + ' ÷ 3 = ' + f(V) + ' m³.'),
          Q('Une planche de renfort forme le triangle ABC rectangle en B, avec AB = ' + AB + ' dm et AC = ' + AC + ' dm. Que vaut cos(BAC) ?', f(AB / AC), [f(AC / AB, 2), f(BC / AC), f(BC / AB, 2)], 'cos(BAC) = côté adjacent ÷ hypoténuse = AB ÷ AC = ' + AB + ' ÷ ' + AC + ' = ' + f(AB / AC) + '.'),
          Q('La fonction f(x) = ' + m + 'x − ' + b + ' donne la température dans la cabane. Quelle est l’image de ' + f(x0) + ' ?', f(m * x0 - b), [f(-m * x0 - b), f(m * x0 + b), f(-(m * x0 - b))], 'f(' + f(x0) + ') = ' + m + ' × (' + f(x0) + ') − ' + b + ' = ' + f(m * x0) + ' − ' + b + ' = ' + f(m * x0 - b) + '.'),
          Q('Températures relevées dans la semaine (°C) : ' + serie.join(' ; ') + '. Quelle est l’étendue de cette série ?', (mx - mn) + ' °C', [mx + ' °C', f(serie.reduce((s, v) => s + v, 0) / 6, 1) + ' °C', (mx - serie[0]) + ' °C'], 'Étendue = plus grande valeur − plus petite valeur = ' + mx + ' − ' + mn + ' = ' + (mx - mn) + ' °C.')
        ] }; } }
    },
    '3e':{
      T1:{ chap:['3-arithmetique', '3-irreductible', '3-semblables'], titre:'Les dalles de la cour', f:c => {
        const [A, B] = c([[252, 180], [168, 120], [240, 156]]), g = pgcd(A, B), dv = [2, 3].map(p => g / p).find(x => Number.isInteger(x) && A % x === 0 && B % x === 0) || 1, k = c([1.5, 2.5, 4]);
        return { contexte:'On veut paver un coin de la cour, un rectangle de ' + A + ' cm sur ' + B + ' cm, avec des dalles carrées identiques, sans les couper.', qs:[
          Q('Quelle est la plus grande longueur possible pour le côté d’une dalle ?', g + ' cm', [dv + ' cm', g * 2 + ' cm', (g + dv) + ' cm', A - B + ' cm'], 'C’est le PGCD de ' + A + ' et ' + B + '. ' + A + ' = ' + ecrireFacteurs(facteurs(A)) + ' et ' + B + ' = ' + ecrireFacteurs(facteurs(B)) + ' : PGCD = ' + g + '.'),
          Q('Combien de dalles faut-il alors ?', String(A / g * B / g), [String(A / g + B / g), String(A * B / g), String(2 * (A / g + B / g))], A + ' ÷ ' + g + ' = ' + A / g + ' dalles dans la longueur, ' + B + ' ÷ ' + g + ' = ' + B / g + ' dans la largeur : ' + A / g + ' × ' + B / g + ' = ' + A / g * B / g + '.'),
          Q('Écris la fraction ' + A + '/' + B + ' sous forme irréductible.', (A / g) + '/' + (B / g), [(A / dv) + '/' + (B / dv), (A / 2) + '/' + (B / 2), (B / g) + '/' + (A / g)], 'On divise numérateur et dénominateur par leur PGCD ' + g + ' : ' + A / g + '/' + B / g + '.'),
          Q('Le logo du collège est un triangle de côtés 3 cm, 4 cm et 5 cm. On l’agrandit : le côté de 3 cm devient ' + f(3 * k) + ' cm. Que devient le côté de 5 cm ?', f(5 * k) + ' cm', [f(5 + 3 * k - 3) + ' cm', f(5 / k, 2) + ' cm', f(5 * k + 1) + ' cm'], 'Agrandissement de coefficient ' + f(3 * k) + ' ÷ 3 = ' + f(k) + ' : 5 × ' + f(k) + ' = ' + f(5 * k) + ' cm (on multiplie, on n’ajoute pas).')
        ] }; } },
      T2:{ chap:['3-fonctions', '3-antecedent', '3-evolutions', '3-inequations'], titre:'Le forfait téléphone', f:c => {
        const a = c([1.5, 2]), b = c([10, 12, 15]), x = c([6, 8, 10]), P = c([24, 30, 36]), ant = (P - b) / a, pc = c([10, 20, 25, 30]);
        return { contexte:'Le forfait A coûte ' + b + ' € par mois plus ' + f(a) + ' € par Go : le prix est f(x) = ' + f(a) + 'x + ' + b + ' pour x Go.', qs:[
          Q('Combien paie-t-on pour ' + x + ' Go ?', eu(a * x + b), [eu(a * (x + b)), eu((a + b) * x), eu(a * x)], 'f(' + x + ') = ' + f(a) + ' × ' + x + ' + ' + b + ' = ' + f(a * x) + ' + ' + b + ' = ' + f(a * x + b) + ' €.'),
          Q('Pour combien de Go paie-t-on ' + P + ' € ? (antécédent de ' + P + ')', f(ant) + ' Go', [f(P / a, 2) + ' Go', f((P + b) / a, 2) + ' Go', f(a * P + b) + ' Go'], f(a) + 'x + ' + b + ' = ' + P + ' ⇔ ' + f(a) + 'x = ' + (P - b) + ' ⇔ x = ' + f(ant) + ' Go.'),
          Q('Le prix du forfait augmente de ' + pc + ' %, puis baisse de ' + pc + ' %. Quelle est l’évolution globale ?', 'Baisse de ' + f(pc * pc / 100) + ' %', ['Aucune évolution', 'Hausse de ' + f(pc * pc / 100) + ' %', 'Baisse de ' + 2 * pc + ' %'], 'Coefficient global : ' + f(1 + pc / 100) + ' × ' + f(1 - pc / 100) + ' = ' + f((1 + pc / 100) * (1 - pc / 100), 4) + ', soit une baisse de ' + f(pc * pc / 100) + ' %.'),
          Q('Le forfait B coûte ' + f(a + 1) + ' € par Go, sans abonnement. Pour quelles consommations x le forfait B est-il moins cher que le A ?', 'x < ' + b, ['x > ' + b, 'x < ' + f(b / (a + 1), 2), 'x < ' + f(b / a, 2)], f(a + 1) + 'x < ' + f(a) + 'x + ' + b + ' ⇔ x < ' + b + ' : B est moins cher en dessous de ' + b + ' Go.')
        ] }; } },
      T3:{ chap:['3-trigonometrie', '3-sphere', '3-debit', '3-statistiques'], titre:'Le château d’eau', f:c => {
        const al = c([30, 40, 50]), Lc = c([40, 50, 60]), r = c([3, 4, 5]), Vs = 4 / 3 * Math.PI * r ** 3, [V, d] = c([[96, 8], [90, 6], [84, 6], [120, 10]]), s = c([[14, 9, 17, 12, 22, 11, 15], [8, 13, 6, 15, 10, 12, 9], [22, 18, 25, 16, 21, 19, 24]]), med = [...s].sort((x, y) => x - y)[3], sin = Math.sin(al * Math.PI / 180);
        return { contexte:'Le réservoir du château d’eau de la commune est une sphère. Un technicien vérifie l’installation.', qs:[
          Q('Un câble de ' + Lc + ' m, tendu du sol au sommet, fait un angle de ' + al + '° avec le sol (horizontal). Quelle est la hauteur du sommet, arrondie au dixième ?', f(Lc * sin, 1) + ' m', [f(Lc * Math.cos(al * Math.PI / 180), 1) + ' m', f(Lc * Math.tan(al * Math.PI / 180), 1) + ' m', f(Lc / sin, 1) + ' m'], 'Le câble est l’hypoténuse : hauteur = ' + Lc + ' × sin(' + al + '°) ≈ ' + f(Lc * sin, 1) + ' m (côté opposé à l’angle).'),
          Q('Le réservoir est une sphère de rayon ' + r + ' m. Quel est son volume, arrondi au m³ ?', f(Vs, 0) + ' m³', [f(Math.PI * r ** 3, 0) + ' m³', f(4 / 3 * Math.PI * r * r, 0) + ' m³', f(4 / 3 * r ** 3, 0) + ' m³', f(4 * Math.PI * r * r, 0) + ' m³'], 'V = 4/3 × π × r³ = 4/3 × π × ' + r + '³ ≈ ' + f(Vs, 0) + ' m³ (4πr², c’est l’aire de la sphère).'),
          Q('Une pompe a un débit de ' + d + ' m³/h. Combien de temps faut-il pour pomper ' + V + ' m³ ?', f(V / d) + ' h', [f(V * d) + ' h', f(V - d) + ' h', f(V / d / 60, 2) + ' h'], 'Durée = volume ÷ débit = ' + V + ' ÷ ' + d + ' = ' + f(V / d) + ' h.'),
          Q('Consommation d’eau relevée 7 jours de suite (m³) : ' + s.join(' ; ') + '. Quelle est la médiane ?', med + ' m³', [f(s.reduce((x, y) => x + y, 0) / 7, 1) + ' m³', s[3] + ' m³', Math.max(...s) + ' m³', (Math.max(...s) - Math.min(...s)) + ' m³'], 'On range les valeurs : ' + [...s].sort((x, y) => x - y).join(' ; ') + '. Il y en a 7 : la médiane est la 4e, ' + med + ' m³.')
        ] }; } }
    }
  };
  const TR = ['T1', 'T2', 'T3'], PRIMAIRE = ['CP', 'CE1', 'CE2', 'CM1', 'CM2'], PETITS = ['CP', 'CE1'], COLLEGE = ['6e', '5e', '4e', '3e'], LYCEE = ['2nde', '1re', 'Tle'];
  const NIVEAUX_COPIE = [...PRIMAIRE, ...COLLEGE, ...LYCEE];
  const NOMS = { T1:'1er trimestre', T2:'2e trimestre', T3:'3e trimestre', bilan:'Bilan de l’année' };
  const DUREE = { CP:20, CE1:25, CE2:30, CM1:40, CM2:40, '6e':45, '5e':45, '4e':55, '3e':55, '2nde':55, '1re':60, Tle:60 };
  const BAREME = { A:6, B:6, C:8 };   // la forme du collège en maths ; les autres formes sont données par forme()
  // v15.51 : la forme de la copie selon la matière et la classe (toujours 20 points : A × 1 pt, B × 2 pts, C × 2 pts).
  //   maths CP-CE1 : 10 questions rapides + un problème en 5 questions (pas de vrai/faux justifié à cet âge) ;
  //   maths CE2 → 3e : 6 automatismes, 3 vrai/faux justifiés, un problème en 4 questions ;
  //   maths lycée : 6 automatismes, 3 vrai/faux justifiés, un exercice d’approfondissement (4 questions sur un même chapitre) ;
  //   autres matières : 8 questions de cours, 3 vrai/faux justifiés, un approfondissement (3 questions sur un même chapitre) ;
  //   au CP-CE1 : 10 questions de cours + un approfondissement en 5 questions.
  function forme(maths, niv){
    const petit = PETITS.includes(niv);
    if(maths) return { maths:true, nA:petit ? 10 : 6, nB:petit ? 0 : 3, nC:petit ? 5 : 4, pb:!!PROBLEMES[niv], duree:DUREE[niv], aide:PRIMAIRE.includes(niv) ? 'Sans calculatrice.' : 'Partie A sans calculatrice ; parties B et C : calculatrice autorisée.' };
    return { maths:false, nA:petit ? 10 : 8, nB:petit ? 0 : 3, nC:petit ? 5 : 3, pb:false, duree:petit ? 20 : PRIMAIRE.includes(niv) ? 30 : COLLEGE.includes(niv) ? 45 : 55, aide:'Sans document : tout se fait de mémoire.' };
  }
  const bareme = F => ({ A:F.nA, B:2 * F.nB, C:2 * F.nC });
  // La source : le coin maths (« maths ») ou une matière (« mat:svt »), avec la même répartition que « Mes trimestres ».
  function source(src){
    const TRI = window.AMI_TRIMESTRES; if(!TRI) return null;
    if(src === 'maths') return TRI.sourceMaths();
    const m = /^mat:([0-9a-z-]{1,30})$/.exec(src || ''); return m ? TRI.sourceMatiere(m[1]) : null;
  }

  // Une copie : mêmes chapitres que « Mes trimestres », problème du trimestre ou approfondissement sur un chapitre.
  function fabriquer(niv, t, graine, src){
    src = src || 'maths';
    const MA = window.MATHS, MT = window.MATIERES, maths = src === 'maths'; if(!MA || (!maths && !MT)) return null;
    if(!NIVEAUX_COPIE.includes(niv) || (t !== 'bilan' && !TR.includes(t))) return null;
    const S = source(src); if(!S || S.niv !== niv) return null;
    const F = forme(maths, niv), r = MA.hasard(graine), c = l => l[Math.floor(r() * l.length)];
    const melange = l => { const o = l.slice(); for(let i = o.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
    const texte = x => typeof x === 'string' ? x : x && (x.en || x.texte) || '';
    const tirer = (parts, n) => (maths ? MA.serie(parts, n, Math.floor(r() * 1e9), 'serieux') : MT.serieParts(S.id, parts, niv, n, Math.floor(r() * 1e9), 'serieux'))
      .filter(q => q && q.bon && q.enonce && [...new Set((q.faux || []).map(texte).filter(x => x && x !== q.bon))].length >= 2);
    const parts = S.parts(t); if(!parts || !parts.length) return null;
    const nAB = F.nA + F.nB, vusE = new Set(), pool = tirer(parts, Math.max(30, nAB + 12)).filter(q => !vusE.has(q.enonce) && vusE.add(q.enonce));
    if(pool.length < nAB) return null;
    // A et B : des chapitres variés d’abord.
    const vus = new Set(), pris = [];
    for(const q of pool) if(!vus.has(q.chap) && pris.length < nAB){ vus.add(q.chap); pris.push(q); }
    for(const q of pool) if(pris.length < nAB && !pris.includes(q)) pris.push(q);
    const choix = q => { const fx = [...new Set((q.faux || []).map(texte).filter(x => x && x !== q.bon))].slice(0, 3); return melange([q.bon, ...fx]); };
    const A = pris.slice(0, F.nA).map((q, i) => ({ id:'A' + (i + 1), pts:1, chap:q.chap, enonce:q.enonce, figure:q.figure, choix:choix(q), bon:q.bon, expl:q.regle || '', lang:q.lang || 'fr' }));
    const B = pris.slice(F.nA, nAB).map((q, i) => { const fx = (q.faux || []).map(texte).filter(x => x && x !== q.bon), vrai = r() < .5, montre = vrai ? q.bon : fx[0];
      return { id:'B' + (i + 1), pts:2, chap:q.chap, enonce:q.enonce, figure:q.figure, montre, vrai, choix:choix(q), bon:q.bon, expl:q.regle || '', lang:q.lang || 'fr' }; });
    let C, probleme = null, chapC = null;
    if(F.pb){
      const t2 = t === 'bilan' ? c(TR) : t, P = PROBLEMES[niv][t2], p = P.f(c);
      C = p.qs.slice(0, F.nC).map((x, i) => ({ id:'C' + (i + 1), pts:2, chap:P.chap[Math.min(i, P.chap.length - 1)], enonce:x.q, choix:melange([x.bon, ...completer(x.bon, x.faux)]), bon:x.bon, expl:x.expl, lang:'fr' }));
      probleme = { titre:P.titre, contexte:p.contexte };
    } else {
      // Approfondissement : plusieurs questions sur un même chapitre du trimestre, différentes de celles de A et B.
      const dejaE = new Set(pris.map(q => q.enonce)), cle = p => maths ? p : p.ch;
      for(const ch of melange([...new Set(parts.map(cle))])){
        const l = tirer(parts.filter(p => cle(p) === ch), 16), vu = new Set(), bon = l.filter(q => !dejaE.has(q.enonce) && !vu.has(q.enonce) && vu.add(q.enonce));
        if(bon.length >= F.nC){ chapC = ch; C = bon.slice(0, F.nC).map((q, i) => ({ id:'C' + (i + 1), pts:2, chap:q.chap, enonce:q.enonce, figure:q.figure, choix:choix(q), bon:q.bon, expl:q.regle || '', lang:q.lang || 'fr' })); break; }
      }
      if(!C) return null;
    }
    return { src, niv, t, graine, A, B, C, forme:F, bareme:bareme(F), probleme, chapC, nomChapC:chapC ? S.nomChap(chapC) : '', duree:F.duree, debut:Date.now() };
  }

  // Notes gardées sur l’appareil, vérifiées à la lecture : maths { '4e-T1': … }, matières { 'svt-4e-T1': … }.
  const borne = x => Math.min(20, Math.max(0, Math.round(+x * 10) / 10)), virg = x => String(x).replace('.', ',');
  const NIVS = '(' + NIVEAUX_COPIE.join('|') + ')', TRS = '(T1|T2|T3|bilan)';
  function lireNotes(champ, motif){ const j = api().J(), o = j[champ] && typeof j[champ] === 'object' ? j[champ] : {}, out = {};
    for(const [k, v] of Object.entries(o)) if(motif.test(k) && v && typeof v === 'object' && Number.isFinite(+v.last))
      out[k] = { last:borne(v.last), best:borne(Number.isFinite(+v.best) ? Math.max(+v.best, +v.last) : v.last), n:Math.min(1e5, Math.max(1, Math.floor(+v.n) || 1)) };
    j[champ] = out; return out; }
  const notes = () => lireNotes('mathsControleClasse', new RegExp('^' + NIVS + '-' + TRS + '$'));
  const notesMat = () => lireNotes('matControleClasse', new RegExp('^[0-9a-z-]{1,30}-' + NIVS + '-' + TRS + '$'));
  const srcDe = S => S && S.cle === 'maths' ? 'maths' : S && S.id ? 'mat:' + S.id : '';
  const cleNote = (src, niv, t) => src === 'maths' ? niv + '-' + t : src.slice(4) + '-' + niv + '-' + t;
  // ligneNote(niv, t) pour les maths, ou ligneNote(S, t) avec la source de l’écran des trimestres.
  const ligneNote = (a, t) => { const src = typeof a === 'string' ? 'maths' : srcDe(a), niv = typeof a === 'string' ? a : a && a.niv;
    const x = (src === 'maths' ? notes() : notesMat())[cleNote(src, niv, t)];
    return x ? tx('Contrôle comme en classe : dernière note {0}/20 · meilleure {1}/20', virg(x.last), virg(x.best)) : ''; };
  // Le bouton n’apparaît que si une copie complète peut être fabriquée (une matière peu fournie n’en a pas) ; résultat gardé.
  const DISPO = new Map();
  function possible(S, t){
    if(!S || !NIVEAUX_COPIE.includes(S.niv)) return false;
    const src = srcDe(S); if(src === 'maths') return true;
    const k = src + '|' + S.niv + '|' + t;
    if(!DISPO.has(k)){ let ok = false; try{ ok = !!(fabriquer(S.niv, t, 4242, src) || fabriquer(S.niv, t, 777, src)); }catch(e){ ok = false; } DISPO.set(k, ok); }
    return DISPO.get(k);
  }
  const dispoS = S => !!S && NIVEAUX_COPIE.includes(S.niv) && (srcDe(S) === 'maths' || ['T1', 'T2', 'T3', 'bilan'].some(t => possible(S, t)));
  function intro(S){
    const F = forme(srcDe(S) === 'maths', S.niv);
    if(F.maths) return F.nB ? (F.pb ? 'Une vraie copie : barème sur 20, automatismes, vrai ou faux justifié, un problème en plusieurs étapes, corrigé détaillé à la fin.' : 'Une vraie copie : barème sur 20, automatismes, vrai ou faux justifié, un exercice d’approfondissement, corrigé détaillé à la fin.') : 'Une vraie copie : barème sur 20, questions rapides et un problème, corrigé détaillé à la fin.';
    return F.nB ? 'Une vraie copie : barème sur 20, questions de cours, vrai ou faux justifié, un exercice d’approfondissement, corrigé détaillé à la fin.' : 'Une vraie copie : barème sur 20, questions de cours et un exercice d’approfondissement, corrigé détaillé à la fin.';
  }
  const actionDe = src => src === 'maths' ? { a:'maths-controle-classe', v:t => t, tri:'maths-tri', triV:'' } : { a:'mat-controle-classe', v:t => src.slice(4) + '|' + t, tri:'mat-tri', triV:src.slice(4) };

  let copie = null, minuterie = 0;
  const radio = (nom, val, txt, l) => '<label class="ccl-choix"><input type="radio" name="' + nom + '" value="' + api().esc(val) + '"> <span' + (l && l !== 'fr' ? ' lang="' + l + '"' : '') + '>' + api().esc(txt) + '</span></label>';
  const titreA = k => k.forme.maths ? 'Exercice A — Automatismes ({0} points)' : 'Exercice A — Questions de cours ({0} points)';
  const titreC = k => k.probleme ? 'Exercice C — Problème ({0} points)' : 'Exercice C — Approfondissement ({0} points)';
  function afficher(){
    const A = api(), esc = A.esc, k = copie, l = window.MATHS.tr.langue ? window.MATHS.tr.langue() : 'fr', bar = k.bareme, lg = q => q.lang !== 'fr' ? ' lang="' + q.lang + '"' : '';
    const fig = q => q.figure ? '<div class="figure-maths">' + q.figure + '</div>' : '';
    A.poser(A.barre(k.src === 'maths' ? 'maths' : 'matieres') + '<main class="ccl-ecran"><form class="ccl" id="ccl-copie" novalidate>' +
      '<header class="ccl-entete"><h2>' + esc(tx('🧾 Contrôle comme en classe')) + '</h2><p><strong>' + esc(tx('Classe : {0}', k.niv)) + ' · ' + esc(tx(NOMS[k.t])) + (k.matiere ? ' · ' + esc(k.matiere) : '') + '</strong></p>' +
      '<p>' + esc(tx('Durée : {0} minutes', k.duree)) + ' · <span id="ccl-temps" role="timer" aria-live="off"></span></p><p class="petit">' + esc(tx(k.forme.aide)) + '</p>' +
      '<p class="petit">' + esc(tx('Les exercices sont indépendants et peuvent être traités dans l’ordre de ton choix. Pas de vanne ni de correction pendant le contrôle.')) + '</p></header>' +
      '<section class="ccl-ex"><h3>' + esc(tx(titreA(k), bar.A)) + '</h3><p class="petit">' + esc(tx('1 point par question.')) + '</p><ol>' +
        k.A.map(q => '<li><p' + lg(q) + '>' + esc(q.enonce) + '</p>' + fig(q) + '<div class="ccl-choix-liste">' + q.choix.map(x => radio(q.id, x, x, q.lang)).join('') + '</div></li>').join('') + '</ol></section>' +
      (k.B.length ? '<section class="ccl-ex"><h3>' + esc(tx('Exercice B — Vrai ou faux ? Justifie ({0} points)', bar.B)) + '</h3><p class="petit">' + esc(tx('Pour chaque affirmation : 1 point pour vrai ou faux, 1 point pour la bonne justification.')) + '</p><ol>' +
        k.B.map((q, i) => '<li><p><strong>' + esc(tx('Affirmation {0}', i + 1)) + '</strong></p><p' + lg(q) + '>' + esc(q.enonce) + '</p>' + fig(q) + '<p>' + esc(tx('Affirmation : la réponse est « {0} ».', q.montre)) + '</p>' +
          '<div class="ccl-choix-liste en-ligne">' + radio(q.id + 'v', 'V', tx('Vrai')) + radio(q.id + 'v', 'F', tx('Faux')) + '</div><p class="petit">' + esc(tx('Justification : la bonne réponse est…')) + '</p>' +
          '<div class="ccl-choix-liste">' + q.choix.map(x => radio(q.id + 'j', x, x, q.lang)).join('') + '</div></li>').join('') + '</ol></section>' : '') +
      '<section class="ccl-ex"><h3>' + esc(tx(titreC(k), bar.C)) + ' · ' + (k.probleme ? '<span lang="fr">' + esc(k.probleme.titre) + '</span>' : esc(k.nomChapC)) + '</h3><p class="petit">' + esc(tx('2 points par question.')) + '</p>' +
        (k.probleme ? (l !== 'fr' ? '<p class="petit">' + esc(tx('Le problème est rédigé en français, comme dans les classes françaises.')) + '</p>' : '') + '<p class="ccl-contexte" lang="fr">' + esc(k.probleme.contexte) + '</p>' : '') + '<ol>' +
        k.C.map(q => '<li><p' + lg(q) + '>' + esc(q.enonce) + '</p>' + fig(q) + '<div class="ccl-choix-liste">' + q.choix.map(x => radio(q.id, x, x, q.lang)).join('') + '</div></li>').join('') + '</ol></section>' +
      '<div class="actions serrees"><button type="button" class="moyen plein" data-a="maths-controle-classe-rendre">' + esc(tx('📤 Rendre ma copie')) + '</button></div></form></main>');
    clearInterval(minuterie); tic(); minuterie = setInterval(tic, 1000);
  }
  function reste(){ return copie ? Math.max(0, copie.debut + copie.duree * 60000 - Date.now()) : 0; }
  function tic(){
    const el = document.getElementById('ccl-temps'); if(!el || !copie){ clearInterval(minuterie); return; }
    const s = Math.ceil(reste() / 1000); el.textContent = tx('Temps restant : {0}', Math.floor(s / 60) + ' min ' + String(s % 60).padStart(2, '0'));
    el.classList.toggle('presque', s <= 300);
    if(s <= 0){ clearInterval(minuterie); rendre(true); }
  }
  const valeur = nom => { const e = document.querySelector('#ccl-copie input[name="' + nom + '"]:checked'); return e ? e.value : null; };
  function lire(){ const k = copie, rep = {};
    for(const q of k.A.concat(k.C)) rep[q.id] = valeur(q.id);
    for(const q of k.B){ rep[q.id + 'v'] = valeur(q.id + 'v'); rep[q.id + 'j'] = valeur(q.id + 'j'); }
    return rep; }
  function rendre(temps){
    if(!copie) return; const k = copie, rep = lire(), bar = k.bareme;
    if(!temps){ const vides = Object.values(rep).filter(v => v == null).length; if(vides && !window.confirm(tx('Tu n’as pas répondu à {0} question(s). Rendre quand même ?', vides))) return; }
    clearInterval(minuterie);
    const pts = { A:0, B:0, C:0 }, rate = {}, lignes = [];
    const esc = api().esc, item = (q, ok, max, votre, extra) => '<li class="' + (ok >= max ? 'ok' : 'rate') + '"><p><strong>' + esc(q.id) + '</strong> · ' + esc(tx('{0} / {1} pt', virg(ok), max)) + '</p><p' + (q.lang !== 'fr' ? ' lang="' + q.lang + '"' : '') + '>' + esc(q.enonce) + '</p>' + (extra || '') +
      '<p>' + (votre == null ? '⏱️ ' + esc(tx('Pas de réponse.')) : (ok >= max ? '✅ ' : '❌ ') + esc(tx('Ta réponse :')) + ' ' + esc(votre)) + '</p><p>✅ ' + esc(tx('Bonne réponse :')) + ' ' + esc(q.bon) + '</p>' + (q.expl ? '<p class="petit">💡 ' + esc(q.expl) + '</p>' : '') + '</li>';
    for(const q of k.A){ const ok = rep[q.id] === q.bon ? 1 : 0; pts.A += ok; if(!ok) rate[q.chap] = 1; lignes.push(item(q, ok, 1, rep[q.id])); }
    for(const q of k.B){ const v = rep[q.id + 'v'], j = rep[q.id + 'j'], okV = v != null && (v === 'V') === q.vrai ? 1 : 0, okJ = j === q.bon ? 1 : 0; pts.B += okV + okJ; if(okV + okJ < 2) rate[q.chap] = 1;
      lignes.push(item(q, okV + okJ, 2, v == null && j == null ? null : (v ? tx(v === 'V' ? 'Vrai' : 'Faux') : '—') + ' · ' + (j || '—'), '<p>' + esc(tx('Affirmation : la réponse est « {0} ».', q.montre)) + ' → <strong>' + esc(tx(q.vrai ? 'Vrai' : 'Faux')) + '</strong></p>')); }
    for(const q of k.C){ const ok = rep[q.id] === q.bon ? 2 : 0; pts.C += ok; if(!ok) rate[q.chap] = 1; lignes.push(item(q, ok, 2, rep[q.id])); }
    const maths = k.src === 'maths', note = borne(pts.A + pts.B + pts.C), nt = maths ? notes() : notesMat(), cle = cleNote(k.src, k.niv, k.t), x = nt[cle];
    nt[cle] = { last:note, best:x ? Math.max(x.best, note) : note, n:x ? x.n + 1 : 1 }; api().J()[maths ? 'mathsControleClasse' : 'matControleClasse'] = nt;
    const A = api(); A.garder(); A.bruit('fin');
    const mot = note >= 16 ? 'Très bien.' : note >= 14 ? 'Bien.' : note >= 12 ? 'Assez bien.' : note >= 10 ? 'Passable : reprends les chapitres en rouge.' : 'Insuffisant : reprends les chapitres en rouge, puis refais le contrôle.';
    const S = source(k.src), faibles = Object.keys(rate), act = actionDe(k.src);
    const exos = [['A', titreA(k)], ...(k.B.length ? [['B', 'Exercice B — Vrai ou faux ? Justifie ({0} points)']] : []), ['C', titreC(k)]];
    copie = null;
    A.poser(A.barre(maths ? 'maths' : 'matieres') + '<main class="centre examen-fin trimestre-fin ccl-fin"><h2>' + esc(tx('🧾 Contrôle comme en classe')) + ' · ' + esc(k.niv) + ' · ' + esc(tx(NOMS[k.t])) + (k.matiere ? ' · ' + esc(k.matiere) : '') + '</h2>' +
      (temps ? '<p class="petit">' + esc(tx('⏱️ Temps écoulé : la copie a été ramassée.')) + '</p>' : '') +
      '<p>' + esc(tx('Ta note')) + '</p><p class="gros-score">' + virg(note) + '/20</p><p>' + esc(tx(mot)) + '</p>' +
      '<h3>' + esc(tx('Détail par exercice')) + '</h3><ul class="pieges-cats bilan-chap">' +
        exos.map(([e, t]) => '<li class="' + (pts[e] / bar[e] < .6 ? 'rate' : 'ok') + '">' + esc(tx(t, bar[e])) + ' : <strong>' + virg(pts[e]) + ' / ' + bar[e] + '</strong></li>').join('') + '</ul>' +
      '<h3>' + esc(tx('📋 Corrigé et barème')) + '</h3><ol class="correction-controle ccl-corrige">' + lignes.join('') + '</ol>' +
      (faibles.length && S ? '<p><strong>' + esc(tx('Chapitres à revoir :')) + '</strong></p><div class="liste-chap">' + faibles.map(S.chapBouton).join('') + '</div>' : faibles.length ? '' : '<p>' + esc(tx('Rien à revoir : bravo, la copie est solide.')) + '</p>') +
      '<div class="actions serrees"><button class="moyen plein" data-a="' + act.a + '" data-v="' + esc(act.v(k.t)) + '">' + esc(tx('🔁 Une autre copie')) + '</button>' +
      '<button class="moyen" data-a="' + act.tri + '"' + (act.triV ? ' data-v="' + esc(act.triV) + '"' : '') + '>' + esc(tx('📅 Mes trimestres')) + '</button></div></main>');
  }
  function lancer(src, t){
    const S = source(src), act = actionDe(src), retour = () => M.actions[act.tri] ? M.actions[act.tri](act.triV || undefined) : api().accueil();
    if(!S || !NIVEAUX_COPIE.includes(S.niv) || (t !== 'bilan' && !TR.includes(t))) return retour();
    copie = fabriquer(S.niv, t, Math.floor(Math.random() * 1e9), src);
    if(!copie) return retour();
    if(src !== 'maths'){ const m = window.MATIERES.trouver(S.id); copie.matiere = m ? m.ic + ' ' + window.MATIERES.nom(m) : ''; }
    afficher();
  }
  Object.assign(M.actions, {
    'maths-controle-classe':t => lancer('maths', t),
    'mat-controle-classe':v => { const s = String(v || ''), i = s.lastIndexOf('|'); return lancer('mat:' + s.slice(0, i), s.slice(i + 1)); },
    'maths-controle-classe-rendre':() => rendre(false)
  });
  // courante : lecture seule, pour les tests.
  window.AMI_CONTROLE_CLASSE = { PROBLEMES, BAREME, DUREE, NIVEAUX:NIVEAUX_COPIE, forme, fabriquer, notes, notesMat, ligneNote, intro, possible,
    dispo:a => typeof a === 'string' ? NIVEAUX_COPIE.includes(a) : dispoS(a), srcDe, actionDe, courante:() => copie };
})();
