// Ami des mots — v13.16 : traductions des textes d’écran qui annoncent maintenant « du CM1 au bac » et de la nouvelle
// présentation de la page d’accueil (clé = français ; valeurs = en, es, de, it, pt).
(function(){
  'use strict';
  const M = '<button class="gros monde-3d-accueil maths-accueil" data-a="maths">', S = ' <span>🦝</span></button>';
  const I = t => '<main class="coin-anglais matieres-ecran"><h2>' + t[0] + '</h2><p class="pieges-intro">' + t[1] + '</p>';
  const T = {
    'Réviser toutes les matières, du CM1 au bac, en jouant : des questions avec la correction expliquée, des fiches de cours et des jeux, avec Plumo, un hibou qui taquine les erreurs, jamais l’élève.':[
      'Revise every subject, from Year 5 to the final exams, while playing: questions with explained answers, revision sheets and games, with Plumo, an owl who teases the mistakes, never the pupil.',
      'Repasar todas las asignaturas, de primaria al bachillerato, jugando: preguntas con la corrección explicada, fichas de repaso y juegos, con Plumo, un búho que se burla de los errores, nunca del alumno.',
      'Alle Fächer wiederholen, von der Grundschule bis zum Abitur, beim Spielen: Fragen mit erklärter Lösung, Lernzettel und Spiele, mit Plumo, einer Eule, die die Fehler aufzieht, nie das Kind.',
      'Ripassare tutte le materie, dalla primaria alla maturità, giocando: domande con la correzione spiegata, schede di ripasso e giochi, con Plumo, un gufo che prende in giro gli errori, mai l’alunno.',
      'Rever todas as disciplinas, do 1.º ciclo ao secundário, a jogar: perguntas com a correção explicada, fichas de revisão e jogos, com o Plumo, um mocho que goza com os erros, nunca com o aluno.'],
    '🎒 Du CM1 au bac':['🎒 From Year 5 to the final exams', '🎒 De primaria al bachillerato', '🎒 Von der Grundschule bis zum Abi', '🎒 Dalla primaria alla maturità', '🎒 Do 1.º ciclo ao secundário'],
    '📚 Toutes les matières':['📚 Every subject', '📚 Todas las asignaturas', '📚 Alle Fächer', '📚 Tutte le materie', '📚 Todas as disciplinas'],
    '🌍 6 langues':['🌍 6 languages', '🌍 6 idiomas', '🌍 6 Sprachen', '🌍 6 lingue', '🌍 6 línguas'],
    '✅ Corrigé pas à pas':['✅ Corrected step by step', '✅ Corregido paso a paso', '✅ Schritt für Schritt korrigiert', '✅ Corretto passo passo', '✅ Corrigido passo a passo'],
    'Des questions expliquées':['Explained questions', 'Preguntas explicadas', 'Erklärte Fragen', 'Domande spiegate', 'Perguntas explicadas'],
    'Chaque réponse est corrigée pas à pas, avec la règle à retenir.':['Every answer is corrected step by step, with the rule to remember.', 'Cada respuesta se corrige paso a paso, con la regla que hay que recordar.', 'Jede Antwort wird Schritt für Schritt korrigiert, mit der Regel zum Merken.', 'Ogni risposta è corretta passo passo, con la regola da ricordare.', 'Cada resposta é corrigida passo a passo, com a regra a reter.'],
    'Des fiches de cours':['Revision sheets', 'Fichas de repaso', 'Lernzettel', 'Schede di ripasso', 'Fichas de revisão'],
    'L’essentiel, un exemple corrigé, la méthode et les pièges de chaque chapitre.':['The key points, a worked example, the method and the traps of every chapter.', 'Lo esencial, un ejemplo resuelto, el método y las trampas de cada capítulo.', 'Das Wichtigste, ein gelöstes Beispiel, die Methode und die Fallen jedes Kapitels.', 'L’essenziale, un esempio svolto, il metodo e le trappole di ogni capitolo.', 'O essencial, um exemplo resolvido, o método e as armadilhas de cada capítulo.'],
    'Contrôles et trimestres':['Tests and terms', 'Exámenes y trimestres', 'Klassenarbeiten und Trimester', 'Verifiche e trimestri', 'Testes e períodos'],
    'Contrôle surprise, contrôles du 1er, 2e et 3e trimestre, brevet et bac blancs.':['Surprise tests, tests for the 1st, 2nd and 3rd term, mock brevet and bac exams.', 'Examen sorpresa, exámenes del 1.er, 2.º y 3.er trimestre, brevet y bac de prueba.', 'Überraschungstest, Arbeiten im 1., 2. und 3. Trimester, Probe-Brevet und Probe-Abi.', 'Verifica a sorpresa, verifiche del 1°, 2° e 3° trimestre, brevet e maturità di prova.', 'Teste surpresa, testes do 1.º, 2.º e 3.º período, brevet e bac de treino.'],
    'Des jeux et des battles':['Games and battles', 'Juegos y batallas', 'Spiele und Battles', 'Giochi e sfide', 'Jogos e batalhas'],
    'Apprendre les mots en 6 langues et défier ses potes.':['Learn words in 6 languages and challenge your friends.', 'Aprender palabras en 6 idiomas y retar a tus amigos.', 'Wörter in 6 Sprachen lernen und Freunde herausfordern.', 'Imparare le parole in 6 lingue e sfidare gli amici.', 'Aprender palavras em 6 línguas e desafiar os amigos.'],
    'Le Labo maths':['The maths lab', 'El laboratorio de mates', 'Das Mathe-Labor', 'Il laboratorio di matematica', 'O laboratório de matemática'],
    'Tracer des courbes, construire des figures, écrire des programmes.':['Plot graphs, build figures, write programs.', 'Trazar curvas, construir figuras, escribir programas.', 'Kurven zeichnen, Figuren konstruieren, Programme schreiben.', 'Tracciare curve, costruire figure, scrivere programmi.', 'Traçar curvas, construir figuras, escrever programas.'],
    'Sans compte':['No account', 'Sin cuenta', 'Ohne Konto', 'Senza account', 'Sem conta'],
    'On entre et on joue : la progression reste sur cet appareil.':['Come in and play: progress stays on this device.', 'Entras y juegas: el progreso se queda en este dispositivo.', 'Reinkommen und spielen: Der Fortschritt bleibt auf diesem Gerät.', 'Si entra e si gioca: i progressi restano su questo dispositivo.', 'Entra-se e joga-se: o progresso fica neste aparelho.'],
    'Toutes les matières, du CM1 au bac et après : questions expliquées et fiches de cours':['Every subject, from Year 5 to the final exam and beyond: explained questions and revision sheets', 'Todas las asignaturas, de primaria al bachillerato y después: preguntas explicadas y fichas de repaso', 'Alle Fächer, von der Grundschule bis zum Abi und danach: erklärte Fragen und Lernzettel', 'Tutte le materie, dalla primaria alla maturità e oltre: domande spiegate e schede di ripasso', 'Todas as disciplinas, do 1.º ciclo ao secundário e depois: perguntas explicadas e fichas de revisão'],
    'Du CM1 au bac, avec Prof Pi':['From Year 5 to the final exam, with Prof Pi', 'De primaria al bachillerato, con Prof Pi', 'Von der Grundschule bis zum Abi, mit Prof Pi', 'Dalla primaria alla maturità, con Prof Pi', 'Do 1.º ciclo ao secundário, com o Prof Pi'],
    'Du CM1 au bac · Prof Pi te vanne':['Year 5 to final exam · Prof Pi teases you', 'De primaria al bachillerato · Prof Pi se burla de ti', 'Von der Grundschule bis zum Abi · Prof Pi zieht dich auf', 'Dalla primaria alla maturità · Prof Pi ti prende in giro', 'Do 1.º ciclo ao secundário · O Prof Pi goza contigo'],
    'Technologie (CM1 → 3e)':['Design and technology (Years 5–10)', 'Tecnología (de primaria a 3.º de ESO)', 'Technik (Klasse 4 bis 9)', 'Tecnologia (dalla primaria alla terza media)', 'Tecnologia (do 4.º ao 9.º ano)']
  };
  T[M + '🔢 Maths du CM1 au bac — Prof Pi te vanne' + S] = [M + '🔢 Maths up to the final exam — Prof Pi teases you' + S, M + '🔢 Mates hasta bachillerato — Prof Pi se burla de ti' + S, M + '🔢 Mathe bis zum Abi — Prof Pi zieht dich auf' + S, M + '🔢 Matematica fino alla maturità — Prof Pi ti prende in giro' + S, M + '🔢 Matemática até ao secundário — O Prof Pi goza contigo' + S];
  T[I(['📚 Matières', 'Le programme du CM1 au bac, avec Plumo qui vanne les erreurs (jamais toi) et t’explique la bonne réponse.'])] = [
    I(['📚 Subjects', 'The French curriculum from Year 5 to the final exam, with Plumo teasing the mistakes (never you) and explaining the right answer.']),
    I(['📚 Asignaturas', 'El programa francés de primaria al bachillerato, con Plumo que se burla de los errores (nunca de ti) y te explica la respuesta correcta.']),
    I(['📚 Fächer', 'Der französische Lehrplan von der Grundschule bis zum Abi, mit Plumo, der die Fehler aufzieht (nie dich) und die richtige Antwort erklärt.']),
    I(['📚 Materie', 'Il programma francese dalla primaria alla maturità, con Plumo che prende in giro gli errori (mai te) e ti spiega la risposta giusta.']),
    I(['📚 Disciplinas', 'O programa francês do 1.º ciclo ao secundário, com o Plumo a gozar com os erros (nunca contigo) e a explicar a resposta certa.'])];
  window.TRAD_ECRANS = window.TRAD_ECRANS || {};
  for(const k in T) if(!window.TRAD_ECRANS[k]) window.TRAD_ECRANS[k] = T[k];
})();
