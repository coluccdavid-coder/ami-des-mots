// Ami des mots — v10.99 : fiches de cours des chapitres ajoutés aux programmes italien et espagnol (js/pays-italie3.js, js/pays-espagne3.js),
// rédigées dans la langue du pays, comme les questions. À faire relire par des professeurs de chaque pays.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (k, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(k, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  // ══════════ ITALIA ══════════
  const MIT = ['Leggere bene la domanda e sottolineare le parole chiave.', 'Sostenere ogni affermazione con un esempio o una data.', 'Rileggere alla fine ortografia e punteggiatura.'];
  f('it-italiano/it-italiano-college2', 'Italiano, scuola media: lessico, testi, miti e poesia',
    ['Parole derivate (prefisso + radice + suffisso), alterate (-ino, -one, -accio) e composte (porta + foglio).', 'Testo narrativo: situazione iniziale, svolgimento, conclusione; narratore interno o esterno.', 'Miti ed epica: Ulisse nell’«Odissea», Enea nell’«Eneide».', 'Poesia: rima baciata (AABB), alternata (ABAB); figure come onomatopea e similitudine.', 'Modi verbali: congiuntivo (che io sia), condizionale (vorrei).'],
    'Analizza la parola «ripensamento».',
    ['Prefisso: ri- (di nuovo).', 'Radice: pens- (pensare).', 'Suffisso: -amento (forma un nome).', 'È una parola derivata: «il fatto di pensarci di nuovo».'], MIT,
    ['Confondere prefisso e suffisso.', 'Scrivere «un amica» senza apostrofo.', 'Usare l’indicativo dopo «penso che».'],
    'Plumo ha inventato la parola «plumissimo». Il dizionario ci sta ancora pensando. 📖');
  f('it-italiano/it-italiano-lycee2', 'Italiano, scuola superiore: autori, generi e scrittura',
    ['La «Commedia»: 3 cantiche, 100 canti, terzine incatenate; Paolo e Francesca nel canto V.', 'Ottocento: Manzoni e il Romanticismo, Leopardi (Operette morali), Verga e il Verismo (I Malavoglia).', 'Novecento: Pascoli (il fanciullino), Pirandello (l’identità), Montale (Ossi di seppia), Futurismo (1909).', 'Prima prova: tipologia A (analisi del testo), B (testo argomentativo), C (riflessione su temi di attualità).', 'Figure retoriche: allitterazione, sinestesia, anafora, metafora.'],
    'Come si imposta una tipologia B?',
    ['Individuare la tesi e gli argomenti del testo proposto.', 'Prendere posizione: d’accordo, in disaccordo o con sfumature.', 'Sostenere la propria tesi con argomenti ed esempi, e rispondere a un’obiezione.', 'Concludere riprendendo la tesi.'], MIT,
    ['Riassumere il testo invece di argomentare.', 'Confondere Verismo e Decadentismo.', 'Citare un autore senza collegarlo alla propria tesi.'],
    'Plumo ha fatto l’analisi del testo di una sua poesia. Voto: 10 alla sincerità, da rivedere la metrica. 🦉');
  f('it-storia/it-storia-college2', 'Storia, scuola media: Roma antica, scoperte, rivoluzioni, geografia',
    ['Roma: fondazione leggendaria nel 753 a.C., Augusto primo imperatore, Pompei sepolta nel 79 d.C.', 'Medioevo e Rinascimento: repubbliche marinare, peste nera (1347–1351), Leonardo da Vinci.', 'Età moderna e contemporanea: Rivoluzione francese (1789), Napoleone, Rivoluzione industriale, Cinque giornate di Milano (1848).', 'Novecento: fascismo e Mussolini, Giorno della Memoria (27 gennaio).', 'Geografia: 20 regioni, il Po, il Monte Bianco, Alpi e Appennini.'],
    'Metti in ordine: Augusto, Leonardo da Vinci, Cinque giornate di Milano, peste nera.',
    ['Augusto: dal 27 a.C.', 'Peste nera: 1347–1351.', 'Leonardo da Vinci: Rinascimento, tra Quattrocento e Cinquecento.', 'Cinque giornate di Milano: 1848.'], MIT,
    ['Confondere a.C. e d.C.', 'Pensare che Giulio Cesare sia stato imperatore.', 'Dimenticare che le regioni sono 20.'],
    'Plumo voleva fare una gita a Pompei nel 79 d.C. Gli hanno consigliato un’altra data. 🌋');
  f('it-storia/it-storia-lycee2', 'Storia, scuola superiore: Novecento e Italia repubblicana',
    ['Rivoluzione russa (1917), crisi del 1929, sbarco in Normandia (6 giugno 1944).', 'Guerra fredda (1947–1991): Stati Uniti contro URSS; muro di Berlino caduto nel 1989.', 'Italia repubblicana: voto alle donne (1946), Costituzione (1948), elezioni del 1948, piano Marshall, anni di piombo, lotta alla mafia.', 'Costituzione: art. 1 (lavoro), art. 3 (uguaglianza), art. 11 (ripudio della guerra).', 'Europa: Trattati di Roma (1957), Maastricht (1992), euro (1999, monete nel 2002).'],
    'Spiega l’articolo 3 della Costituzione.',
    ['Primo comma: tutti i cittadini sono uguali davanti alla legge.', 'Niente distinzioni di sesso, razza, lingua, religione, opinioni, condizioni personali e sociali.', 'Secondo comma: la Repubblica rimuove gli ostacoli che limitano l’uguaglianza.', 'È l’uguaglianza formale e sostanziale.'], MIT,
    ['Confondere CEE (1957) e Unione europea (1992).', 'Pensare che le donne votassero già nel 1919.', 'Attribuire le leggi al governo invece che al Parlamento.'],
    'Plumo ha chiesto di votare al referendum del 1946. Gli hanno risposto che i gufi non erano ancora in lista. 🗳️');
  f('it-scienze/it-scienze-college2', 'Scienze, scuola media: corpo umano, ecosistemi, energia',
    ['Corpo umano: polmoni (scambi gassosi), digestione che inizia in bocca, globuli rossi con emoglobina, 206 ossa.', 'Ecosistemi: produttori, consumatori, decompositori; i funghi sono un regno a parte.', 'Energia: rinnovabile (sole, vento, acqua, geotermia a Larderello) o fossile.', 'Elettricità: circuito chiuso, conduttori e isolanti, magneti.', 'Terra e cielo: terremoti ai confini delle placche, la Luna intorno alla Terra in circa 27 giorni.'],
    'Costruisci una catena alimentare del bosco.',
    ['Produttore: la quercia (fa la fotosintesi).', 'Consumatore primario: lo scoiattolo mangia le ghiande.', 'Consumatore secondario: la volpe.', 'Decompositori: funghi e batteri riciclano i resti.'], MIT,
    ['Pensare che gli antibiotici curino i virus.', 'Confondere conduttori e isolanti.', 'Dire che i funghi sono piante.'],
    'Plumo ha provato a fare la fotosintesi al sole. Ha prodotto solo un bel pisolino. ☀️');
  f('it-scienze/it-scienze-lycee2', 'Scienze, scuola superiore: chimica organica, genetica, fisica',
    ['Chimica organica: il carbonio fa quattro legami; metano CH₄; reazioni esotermiche e catalizzatori.', 'Biologia: proteine fatte di amminoacidi, RNA messaggero, alleli dominanti e recessivi, mutazioni.', 'Onde: frequenza in hertz, v = λ · f; il suono non si propaga nel vuoto.', 'Elettromagnetismo: Ørsted (1820), Maxwell; Marconi e la radio.', 'Meccanica ed energia: gravitazione di Newton, energia potenziale m · g · h; la mole.'],
    'Incrocio Aa × Aa: che proporzioni si ottengono?',
    ['Gameti: A e a da ciascun genitore.', 'Genotipi: AA, Aa, Aa, aa (1 : 2 : 1).', 'Fenotipi: 3 dominanti per 1 recessivo.', 'È la seconda legge di Mendel.'], MIT,
    ['Confondere frequenza e lunghezza d’onda.', 'Pensare che un catalizzatore si consumi.', 'Dire che ogni mutazione è una malattia.'],
    'Plumo ha cercato di ascoltare la musica nello spazio. Silenzio totale: il suono è rimasto a casa. 🚀');
  f('it-filosofia/it-filosofia-lycee2', 'Filosofia: etica, politica, conoscenza, filosofi italiani',
    ['Etica antica: Epicuro (atarassia), gli stoici (accettare ciò che non dipende da noi).', 'Pensiero italiano: Machiavelli (politica e morale), Pico (dignità dell’uomo), Bruno (universo infinito), Vico (verum ipsum factum), Croce, Gramsci (egemonia).', 'Moderni: Cartesio (dubbio metodico), Hume (abitudine), Kant (illuminismo), Rousseau, Montesquieu.', 'Contemporanei: utilitarismo, Comte, Kierkegaard, Sartre, Arendt, Popper (falsificabilità).', 'Al colloquio: collegare autori e concetti a un tema, con esempi.'],
    'Confronta Machiavelli e Kant sulla morale.',
    ['Machiavelli: il principe valuta i mezzi in base al fine politico (conservare lo Stato).', 'Kant: un’azione è morale se fatta per dovere, secondo l’imperativo categorico.', 'Differenza: realismo politico contro universalità della legge morale.', 'Conclusione: due modi diversi di pensare il rapporto tra efficacia e giustizia.'], MIT,
    ['Ridurre Machiavelli a «il fine giustifica i mezzi».', 'Confondere Epicuro con la ricerca di piaceri senza limiti.', 'Elencare autori senza collegarli.'],
    'Plumo ha applicato il dubbio metodico al pranzo. Alla fine ha mangiato lo stesso. 🍝');

  // ══════════ ESPAÑA ══════════
  const MES = ['Leer bien el enunciado y subrayar las palabras clave.', 'Apoyar cada afirmación con un ejemplo o un dato.', 'Revisar al final la ortografía y la puntuación.'];
  f('es-lengua/es-lengua-college2', 'Lengua, ESO: léxico, textos, acentuación y géneros',
    ['Acentuación: agudas con tilde si terminan en vocal, n o s; llanas si no; esdrújulas siempre.', 'Por qué, porque, porqué, por que; a ver y haber.', 'Formación de palabras: derivadas (pan-adero) y compuestas (saca-corchos).', 'Textos: narrativo, expositivo, argumentativo; narrador interno o externo.', 'Literatura medieval y del XIX: Cantar de mio Cid, El conde Lucanor, romances, Bécquer, Galdós.'],
    '¿Lleva tilde «camion»?',
    ['Separamos en sílabas: ca-mion (dos sílabas).', 'La sílaba tónica es la última: es aguda.', 'Termina en n: las agudas en n llevan tilde.', 'Se escribe «camión».'], MES,
    ['Poner tilde a «examen» (llana en n).', 'Escribir «haber» en lugar de «a ver».', 'Confundir el complemento directo con el sujeto.'],
    'Plumo puso tilde en todas las palabras para ir sobre seguro. El profesor le devolvió unas cuantas. ✏️');
  f('es-lengua/es-lengua-lycee2', 'Lengua, bachillerato: del Siglo de Oro a hoy, sintaxis y comentario',
    ['Siglo de Oro: Garcilaso, mística (San Juan de la Cruz), culteranismo (Góngora) y conceptismo (Quevedo).', 'Siglos XVIII y XIX: Moratín, Zorrilla, Clarín (La Regenta), Pardo Bazán y el naturalismo.', 'Siglo XX: Lorca, Laforet (Nada), Cela (tremendismo), Delibes; boom latinoamericano (Cortázar, Rulfo, García Márquez).', 'Sintaxis: subordinadas sustantivas, adjetivas y adverbiales (condicional, causal, final…).', 'Comentario crítico: tema, resumen, estructura, cohesión y opinión argumentada.'],
    'Analiza: «El libro que me prestaste es genial».',
    ['Oración principal: «El libro es genial».', 'Subordinada: «que me prestaste».', 'Complementa al sustantivo «libro»: es adjetiva (de relativo).', 'Nexo: el relativo «que», que funciona como complemento directo.'], MES,
    ['Confundir culteranismo y conceptismo.', 'Resumir el texto en lugar de comentarlo.', 'Olvidar la valoración argumentada al final.'],
    'Plumo escribió un soneto culterano. Ni él mismo sabe aún de qué trata. 🦉');
  f('es-historia/es-historia-college2', 'Geografía e Historia, ESO: de la prehistoria al mundo actual',
    ['Prehistoria: Altamira (Paleolítico), Neolítico (agricultura, sedentarismo).', 'Hispania romana (acueducto de Segovia), reino visigodo de Toledo, al-Ándalus (Mezquita de Córdoba).', 'Edad Media: Navas de Tolosa (1212), Camino de Santiago, fin del reino nazarí (1492).', 'Edad Moderna: Magallanes y Elcano, Hernán Cortés, Carlos I, Felipe II y El Escorial.', 'Geografía: continentes y océanos, clima mediterráneo, éxodo rural, España vaciada, sectores económicos.'],
    'Ordena: Altamira, acueducto de Segovia, Mezquita de Córdoba, El Escorial.',
    ['Altamira: Paleolítico superior.', 'Acueducto de Segovia: época romana (siglos I–II).', 'Mezquita de Córdoba: al-Ándalus (desde el siglo VIII).', 'El Escorial: Felipe II, siglo XVI.'], MES,
    ['Pensar que Colón dio la vuelta al mundo.', 'Confundir Toledo visigodo y Córdoba califal.', 'Olvidar que el sector terciario es el de los servicios.'],
    'Plumo quiso hacer el Camino de Santiago volando. Le sellaron la credencial, pero sin los kilómetros. 🦉');
  f('es-historia/es-historia-lycee2', 'Historia, bachillerato: siglos XIX y XX y democracia',
    ['Siglo XIX: Fernando VII, guerras carlistas, Primera República (1873), Semana Trágica (1909).', 'Siglo XX: Segunda República, Guerra Civil, franquismo (1939–1975), desarrollismo.', 'Transición: Ley para la Reforma Política (1976), elecciones de 1977, Constitución de 1978 (Título I derechos, Título VIII Estado autonómico).', 'Mundo contemporáneo: guerras mundiales, Holocausto, ONU (1945), guerra fría, crisis de los misiles, fin de la URSS (1991).', 'Comentario de fuentes: clasificar, analizar, contextualizar, concluir.'],
    'Comenta una fuente: la Constitución de 1978, artículo 14.',
    ['Clasificación: texto jurídico, fuente primaria, Cortes Generales, 1978.', 'Análisis: igualdad ante la ley, sin discriminación por nacimiento, sexo, religión u opinión.', 'Contexto: la Transición tras la dictadura franquista.', 'Conclusión: base del Estado social y democrático de derecho.'], MES,
    ['Confundir la Primera (1873) y la Segunda República (1931).', 'Situar la ONU antes de 1945.', 'Opinar sin analizar la fuente.'],
    'Plumo propuso una enmienda a la Constitución: siesta obligatoria. Sigue en trámite. 📜');
  f('es-ciencias/es-ciencias-college2', 'Ciencias, ESO: cuerpo humano, salud, ecosistemas y energía',
    ['Aparato circulatorio: arterias (salen del corazón), venas (vuelven), capilares.', 'Salud: glúcidos para la energía, antibióticos solo contra bacterias, vacunas.', 'Ecosistemas: productores, consumidores, descomponedores; Doñana y el lince ibérico; Red Natura 2000.', 'Energía: se conserva y se transforma; julio (J); paneles solares.', 'Física y química: densidad (m/V), flotación, circuitos en serie y en paralelo, cambios físicos y químicos.'],
    '¿Flota un trozo de corcho de 2 g y 8 cm³?',
    ['Densidad = masa / volumen = 2 / 8 = 0,25 g/cm³.', 'Densidad del agua: 1 g/cm³.', '0,25 es menor que 1.', 'El corcho flota.'], MES,
    ['Tomar antibióticos contra un resfriado.', 'Confundir vatio (potencia) y julio (energía).', 'Pensar que todo lo pesado se hunde.'],
    'Plumo intentó calcular su densidad. Le salió «ligero como una pluma». 🪶');
  f('es-ciencias/es-ciencias-lycee2', 'Ciencias, bachillerato: metabolismo, química orgánica y física moderna',
    ['Metabolismo: respiración celular en las mitocondrias, ATP, fase luminosa de la fotosíntesis.', 'Biotecnología: vacunas de ARNm, CRISPR (Francis Mojica), Margarita Salas.', 'Química orgánica: grupos funcionales (–OH, –COOH), etanol, isómeros; equilibrio y Le Châtelier.', 'Electromagnetismo: inducción (Faraday), alternadores, campo eléctrico E = F / q.', 'Física moderna: dualidad onda-corpúsculo, efecto fotoeléctrico, radiactividad, fisión.'],
    'Un isótopo tiene un periodo de 8 días. ¿Qué queda de 80 g tras 24 días?',
    ['24 días son 3 periodos.', 'Tras 1 periodo: 40 g.', 'Tras 2 periodos: 20 g.', 'Tras 3 periodos: 10 g.'], MES,
    ['Pensar que todo desaparece tras dos periodos.', 'Confundir fisión y fusión.', 'Creer que el ARNm modifica el ADN.'],
    'Plumo quiso editar su ADN para tener más plumas. El laboratorio le recordó que ya tiene muchas. 🧬');
  f('es-filosofia/es-filosofia-lycee2', 'Filosofía: lógica, ética, política y pensamiento en español',
    ['Lógica: silogismo, deducción e inducción; falacias ad hominem, ad populum, ad verecundiam.', 'Ética: Aristóteles (término medio), Kant (por deber), utilitarismo, bioética.', 'Política: Platón (rey filósofo), Hobbes (Leviatán), Locke (derechos naturales), Rawls (velo de ignorancia).', 'Pensamiento en español: Unamuno, Ortega y Gasset, María Zambrano, Savater, Adela Cortina (aporofobia).', 'Disertación: tesis, argumentos, objeciones y conclusión.'],
    'Detecta la falacia: «Ese científico se equivoca, porque es muy antipático».',
    ['Se critica a la persona, no su argumento.', 'Su carácter no dice nada sobre la verdad de lo que afirma.', 'Es una falacia ad hominem.', 'Habría que discutir sus datos y razones.'], MES,
    ['Confundir inducción y deducción.', 'Atribuir «yo soy yo y mi circunstancia» a Unamuno.', 'Dar opiniones sin argumentos.'],
    'Plumo construyó un silogismo: todas las aves vuelan, yo soy un ave, luego… se quedó en el sofá. 🦉');
})();
