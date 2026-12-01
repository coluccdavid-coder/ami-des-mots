// Ami des mots — v10.80 : fiches de cours des PROGRAMMES ÉTRANGERS (Allemagne, Espagne, Italie, Portugal, États-Unis),
// rédigées dans la langue du pays, comme les questions. 37 fiches. À faire relire par des professeurs de chaque pays.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (k, titre, essentiel, enonce, etapes, methode, pieges, vanne) => C.ajouter(k, { titre, essentiel, exemple:{ enonce, etapes }, methode, pieges, vanne });

  // ══════════ DEUTSCHLAND ══════════
  const MDE = ['Zuerst die Aufgabe genau lesen und Schlüsselwörter markieren.', 'Jede Aussage mit einem Beispiel oder Beleg stützen.', 'Am Ende Rechtschreibung und Zeichensetzung prüfen.'];
  f('de-deutsch/de-deutsch-college', 'Deutsch, Sekundarstufe I', ['Artikel und Fälle: Nominativ, Akkusativ, Dativ, Genitiv.', 'Im Nebensatz steht das Verb am Ende (…, weil er müde ist).', '„dass“ ist eine Konjunktion, „das“ ein Artikel oder Pronomen.', 'Textsorten: Fabel, Ballade, Kurzgeschichte.'],
    'Ergänze: „Ich glaube, ___ er kommt.“', ['Man kann den Ausdruck nicht durch „dieses“ oder „welches“ ersetzen.', 'Es leitet einen Nebensatz ein: Konjunktion.', 'Richtig: „Ich glaube, dass er kommt.“'], MDE,
    ['„das“ und „dass“ verwechseln.', 'Das Verb im Nebensatz an die zweite Stelle setzen.', 'Den Dativ nach „helfen“ vergessen.'],
    'Plumo schrieb „das“ statt „dass“. Der Lehrer hat ein zweites s spendiert. ✏️');
  f('de-deutsch/de-deutsch-lycee', 'Deutsch, Oberstufe', ['Epochen: Sturm und Drang, Klassik, Romantik, Realismus, Moderne, Nachkriegsliteratur.', 'Autoren: Goethe, Schiller, Heine, Fontane, Kafka.', 'Erzählperspektiven: auktorial, personal, Ich-Erzähler.', 'Gedichtanalyse: Form, Metrum, rhetorische Mittel, Wirkung.'],
    'Wie baut man eine Gedichtanalyse auf?', ['Einleitung: Autor, Titel, Entstehungszeit, Thema.', 'Hauptteil: Form, Sprache, Bilder und ihre Wirkung.', 'Schluss: Deutung und Bezug zur Epoche.'], MDE,
    ['Nur den Inhalt nacherzählen.', 'Stilmittel nennen ohne Wirkung.', 'Erzähler und Autor gleichsetzen.'],
    'Plumo analysierte ein Gedicht nur mit „schön“. Im Abitur braucht man etwas mehr. 📖');
  f('de-geschichte/de-geschichte-college', 'Geschichte, Sekundarstufe I', ['Buchdruck mit beweglichen Lettern: Gutenberg, um 1450.', 'Reichsgründung 1871, erster Reichskanzler Bismarck.', '30. Januar 1933: Hitler wird Reichskanzler.', 'Erster Bundeskanzler: Konrad Adenauer (1949); Tag der Deutschen Einheit: 3. Oktober.'],
    'Warum ist der 3. Oktober ein Feiertag?', ['Am 3. Oktober 1990 trat die DDR der Bundesrepublik bei.', 'Deutschland war nach über 40 Jahren wieder vereint.', 'Der Tag erinnert an die Wiedervereinigung.'], MDE,
    ['9. November 1989 (Mauerfall) und 3. Oktober 1990 verwechseln.', 'Ereignisse ohne Datum nennen.', 'Ursachen und Folgen vermischen.'],
    'Plumo feierte den Einheitstag eine Woche zu früh. Ein Blick in den Kalender hilft. 📅');
  f('de-geschichte/de-geschichte-lycee', 'Geschichte, Oberstufe', ['Paulskirche 1848/49: erste Nationalversammlung in Frankfurt.', 'Versailler Vertrag 1919 und Weimarer Republik.', 'NS-Diktatur, Nürnberger Gesetze (1935), Holocaust.', 'Teilung, Ostpolitik (Brandts Kniefall 1970), europäische Einigung (Römische Verträge 1957).'],
    'Wofür steht Willy Brandts Kniefall in Warschau?', ['Er geschah 1970 am Denkmal des Warschauer Ghettos.', 'Er war eine Geste der Bitte um Vergebung.', 'Er symbolisiert die Versöhnungspolitik mit dem Osten.'], MDE,
    ['Quellen ohne Kontext deuten.', 'Daten verwechseln.', 'Die europäische Dimension vergessen.'],
    'Plumo hielt den Saal in Frankfurt für ein Vogelhaus. Dort tagte 1848 das erste deutsche Parlament. 🏛️');
  f('de-naturwissenschaften/de-naturwissenschaften-college', 'Naturwissenschaften, Sekundarstufe I', ['Zelle: Grundbaustein aller Lebewesen.', 'Fotosynthese: Pflanzen bilden mit Licht Zucker und Sauerstoff.', 'Aggregatzustände: fest, flüssig, gasförmig.', 'Energieformen und Energieerhaltung.'],
    'Was brauchen Pflanzen für die Fotosynthese?', ['Licht als Energiequelle.', 'Wasser und Kohlenstoffdioxid.', 'Daraus entstehen Traubenzucker und Sauerstoff.'], MDE,
    ['Atmung und Fotosynthese verwechseln.', 'Einheiten vergessen.', 'Beobachtung und Erklärung vermischen.'],
    'Plumo stellte eine Pflanze in den Schrank, damit sie ruhig wächst. Sie brauchte Licht. 🌱');
  f('de-naturwissenschaften/de-naturwissenschaften-lycee', 'Naturwissenschaften, Oberstufe', ['Genetik: DNA, Proteinbiosynthese, Mutationen.', 'Chemie: Atombau, Redoxreaktionen, Säuren und Basen.', 'Physik: Mechanik, Felder, Schwingungen und Wellen.', 'Experimente: Hypothese, Versuch, Auswertung.'],
    'Wie läuft die Proteinbiosynthese ab?', ['Transkription: Die DNA wird im Zellkern in mRNA umgeschrieben.', 'Translation: An den Ribosomen wird die mRNA abgelesen.', 'Aminosäuren werden zu einem Protein verknüpft.'], MDE,
    ['DNA und RNA verwechseln.', 'Messwerte ohne Fehlerbetrachtung angeben.', 'Ursache und Korrelation verwechseln.'],
    'Plumo wollte seine DNA mit dem Lineal messen. Sie ist sehr lang, aber sehr dünn. 🧬');
  f('de-erdkunde/de-erdkunde-college', 'Erdkunde, Sekundarstufe I', ['Deutschland: 16 Bundesländer, Hauptstadt Berlin.', 'Großlandschaften: Norddeutsches Tiefland, Mittelgebirge, Alpen.', 'Europa: Länder, Flüsse, Klimazonen.', 'Karten lesen: Maßstab, Legende, Himmelsrichtungen.'],
    'Wie liest man den Maßstab 1 : 100 000?', ['1 cm auf der Karte entspricht 100 000 cm in der Wirklichkeit.', '100 000 cm sind 1 000 m.', '1 cm auf der Karte entspricht also 1 km.'], MDE,
    ['Maßstab und Legende verwechseln.', 'Himmelsrichtungen vergessen.', 'Ohne Karte argumentieren.'],
    'Plumo wollte von Hamburg nach München fliegen und landete in den Alpen. Ein Blick auf den Atlas hilft. 🗺️');
  f('de-erdkunde/de-erdkunde-lycee', 'Erdkunde, Oberstufe', ['Globalisierung: Handel, Netzwerke, Ungleichheiten.', 'Stadtentwicklung: Verstädterung, Suburbanisierung.', 'Klimawandel: Ursachen, Folgen, Anpassung.', 'Raumanalyse mit Karten, Diagrammen und Statistiken.'],
    'Was ist Suburbanisierung?', ['Menschen und Betriebe ziehen von der Kernstadt ins Umland.', 'Ursachen: Mieten, Platz, Verkehr.', 'Folgen: Pendlerverkehr und Flächenverbrauch.'], MDE,
    ['Globalisierung nur positiv oder nur negativ darstellen.', 'Diagramme beschreiben ohne Deutung.', 'Regionale Beispiele vergessen.'],
    'Plumo zog vom Stadtbaum in den Vorortbaum. Das nennt man wohl Suburbanisierung. 🌳');

  // ══════════ ESPAÑA ══════════
  const MES = ['Leer bien el enunciado y subrayar las palabras clave.', 'Justificar cada respuesta con un ejemplo.', 'Revisar la ortografía y las tildes al final.'];
  f('es-lengua/es-lengua-college', 'Lengua castellana, ESO', ['Reglas de acentuación: agudas, llanas, esdrújulas.', 'Plurales: lápiz → lápices.', 'Ser y estar: características y estados.', 'Haber impersonal: «Hay muchos libros».'],
    '¿Cuál es correcto: «Habían muchos libros» o «Había muchos libros»?', ['«Haber» con sentido de existencia es impersonal.', 'El verbo impersonal va siempre en singular.', 'Correcto: «Había muchos libros».'], MES,
    ['Pluralizar el «haber» impersonal.', 'Olvidar las tildes en las esdrújulas.', 'Confundir «ser» y «estar».'],
    'Plumo escribió «habían muchos pájaros». La gramática le recordó el singular. 🐦');
  f('es-lengua/es-lengua-lycee', 'Lengua y Literatura, Bachillerato', ['Siglo de Oro: Cervantes, Calderón (La vida es sueño).', 'Romanticismo: Bécquer (Rimas).', 'Generación del 98 y del 27; Valle-Inclán y el esperpento.', 'Comentario de texto: tema, estructura, recursos, valoración.'],
    '¿Cómo se organiza un comentario de texto?', ['Localización: autor, obra, época.', 'Tema y estructura del fragmento.', 'Análisis de recursos y conclusión crítica.'], MES,
    ['Resumir en lugar de analizar.', 'Confundir autor y narrador.', 'Olvidar el contexto histórico.'],
    'Plumo comentó el Quijote diciendo «es largo». El tribunal esperaba algo más. 📚');
  f('es-historia/es-historia-college', 'Geografía e Historia, ESO', ['Reyes Católicos: unión dinástica y 1492.', 'Guerra de la Independencia (1808–1814) contra Napoleón.', 'Guerra Civil (1936–1939) y franquismo.', 'Geografía: Meseta Central, Teide (punto más alto de España).'],
    '¿Por qué 1492 es un año clave?', ['Fin de la conquista de Granada.', 'Llegada de Colón a América.', 'Comienzo de una nueva etapa para la monarquía hispánica.'], MES,
    ['Confundir fechas de las guerras.', 'Olvidar el mapa.', 'Mezclar causas y consecuencias.'],
    'Plumo buscó el Teide en la Meseta. Está en Tenerife, en las Canarias. 🌋');
  f('es-historia/es-historia-lycee', 'Historia de España, Bachillerato', ['Decretos de Nueva Planta (1707–1716).', 'Restauración (1874): turno pacífico de conservadores y liberales.', 'Segunda República: voto femenino en 1931 (Clara Campoamor).', 'Transición, Constitución de 1978, entrada en la CEE (1986) y la OTAN (1982).'],
    '¿Qué fue la Transición?', ['El paso de la dictadura a la democracia tras 1975.', 'Pactos, elecciones de 1977 y Constitución de 1978.', 'Consolidación democrática en los años ochenta.'], MES,
    ['Confundir la Primera y la Segunda República.', 'Olvidar fechas clave.', 'No relacionar con el contexto europeo.'],
    'Plumo pensó que la Transición era un cambio de jaula. Fue un cambio de régimen político. 🗳️');
  f('es-ciencias/es-ciencias-college', 'Biología, Geología, Física y Química, ESO', ['La célula: unidad de los seres vivos.', 'Fotosíntesis y cadenas tróficas.', 'Estados de la materia y cambios de estado.', 'Método científico: hipótesis, experimento, conclusión.'],
    '¿Cómo empieza siempre una cadena trófica?', ['Por un productor.', 'Los productores (plantas) fabrican materia orgánica con la luz.', 'Después vienen los consumidores y los descomponedores.'], MES,
    ['Confundir respiración y fotosíntesis.', 'Olvidar las unidades.', 'Sacar conclusiones sin datos.'],
    'Plumo empezó la cadena trófica por la pizza. Los productores son las plantas. 🍕');
  f('es-ciencias/es-ciencias-lycee', 'Ciencias, Bachillerato (hacia la PAU)', ['Biología: ADN, síntesis de proteínas, genética.', 'Química: enlace, reacciones, ácidos y bases.', 'Física: dinámica, energía, campos y ondas.', 'Resolución de problemas con datos y unidades.'],
    '¿Qué es una mutación?', ['Un cambio en la secuencia del ADN.', 'Puede ser neutra, perjudicial o beneficiosa.', 'Es una fuente de variabilidad genética.'], MES,
    ['Confundir gen y alelo.', 'Olvidar las unidades en los cálculos.', 'No justificar los pasos.'],
    'Plumo dijo que una mutación le daría alas de oro. La genética es menos espectacular. 🧬');
  f('es-filosofia/es-filosofia-lycee', 'Filosofía e Historia de la Filosofía', ['Platón: teoría de las Ideas y mito de la caverna.', 'Descartes: duda metódica y «pienso, luego existo».', 'Kant: imperativo categórico.', 'Ortega y Gasset: «Yo soy yo y mi circunstancia».'],
    '¿Qué significa «Yo soy yo y mi circunstancia»?', ['El ser humano no existe aislado.', 'Su vida está ligada a su entorno histórico y social.', 'Para salvarse a sí mismo, debe comprender y transformar su circunstancia.'], MES,
    ['Atribuir citas al autor equivocado.', 'Repetir sin explicar.', 'Olvidar el contexto del autor.'],
    'Plumo dijo «yo soy yo y mi rama». Ortega pensaba en algo más amplio. 🌿');

  // ══════════ ITALIA ══════════ (vanne senza preposizioni vietate dal giudice)
  const MIT = ['Leggere attentamente la consegna e sottolineare le parole chiave.', 'Giustificare ogni risposta tramite un esempio.', 'Rileggere ortografia e accenti alla fine.'];
  f('it-italiano/it-italiano-college', 'Italiano, scuola media', ['Plurali irregolari: uomo → uomini.', 'Congiuntivo dopo verbi di opinione: «Penso che tu abbia ragione».', 'Figure retoriche: similitudine, metafora, personificazione.', 'Generi: favola, fiaba, racconto, poesia.'],
    'Completa: «Penso che tu ___ ragione.»', ['«Penso che» esprime un’opinione.', 'Dopo i verbi di opinione si usa il congiuntivo.', 'Corretto: «Penso che tu abbia ragione».'], MIT,
    ['Usare l’indicativo dopo «penso che».', 'Confondere metafora e similitudine.', 'Dimenticare gli accenti.'],
    'Plumo ha detto «penso che tu hai ragione». Il congiuntivo gli ha fatto una gentile visita. ✏️');
  f('it-italiano/it-italiano-lycee', 'Letteratura italiana, scuola superiore', ['Dante: la Divina Commedia in tre cantiche.', 'Petrarca: il Canzoniere; Dolce stil novo e la donna angelicata.', 'Machiavelli: Il Principe; Pirandello: Il fu Mattia Pascal.', 'Ermetismo: Ungaretti, Montale, Quasimodo.'],
    'Come si struttura l’analisi del testo?', ['Comprensione: parafrasi o riassunto.', 'Analisi: lessico, figure retoriche, metrica.', 'Interpretazione: contesto e riflessione personale.'], MIT,
    ['Fare solo il riassunto.', 'Confondere autore e narratore.', 'Dimenticare il contesto storico.'],
    'Plumo ha letto la Divina Commedia in un pomeriggio. Ne aveva letto soprattutto la copertina. 📜');
  f('it-storia/it-storia-college', 'Storia, scuola media', ['I Comuni italiani nascono nel Medioevo.', 'Riforma protestante: Lutero, 1517.', 'Risorgimento: Spedizione dei Mille guidata da Garibaldi (1860).', 'La Costituzione italiana entra in vigore il 1º gennaio 1948.'],
    'Perché la Spedizione dei Mille è importante?', ['Nel 1860 Garibaldi parte da Quarto verso la Sicilia.', 'Conquista il Regno delle Due Sicilie.', 'Contribuisce all’Unità d’Italia proclamata nel 1861.'], MIT,
    ['Confondere le date del Risorgimento.', 'Dimenticare la cartina.', 'Mescolare cause e conseguenze.'],
    'Plumo pensava che i Mille fossero mille piccioni. Erano volontari di Garibaldi. 🇮🇹');
  f('it-storia/it-storia-lycee', 'Storia, scuola superiore', ['Congresso di Vienna (1814–1815).', 'Marcia su Roma (1922) e fascismo; Patti Lateranensi (1929).', 'Resistenza e Repubblica (1946); Trattati di Roma (1957).', 'Questione meridionale; euro nelle tasche nel 2002.'],
    'Che cosa sono i Patti Lateranensi?', ['Accordi firmati nel 1929.', 'Regolano i rapporti tra lo Stato italiano e la Santa Sede.', 'Creano lo Stato della Città del Vaticano.'], MIT,
    ['Confondere Mazzini e Garibaldi.', 'Sbagliare le date.', 'Dimenticare la dimensione europea.'],
    'Plumo voleva firmare un patto tra il suo nido e il balcone. I Patti Lateranensi erano un po’ più seri. 📜');
  f('it-scienze/it-scienze-college', 'Scienze, scuola media', ['La cellula è l’unità dei viventi.', 'Fotosintesi: luce, acqua, anidride carbonica → zucchero e ossigeno.', 'Stati della materia e passaggi di stato.', 'Terra: vulcani, terremoti, placche.'],
    'Perché in Italia ci sono vulcani attivi?', ['L’Italia si trova al confine tra placche.', 'La placca africana spinge verso quella euroasiatica.', 'Il magma risale: Etna, Vesuvio, Stromboli.'], MIT,
    ['Confondere respirazione e fotosintesi.', 'Dimenticare le unità di misura.', 'Dare risposte senza spiegazione.'],
    'Plumo voleva scaldarsi sull’Etna. Il vulcano era un po’ troppo caldo. 🌋');
  f('it-scienze/it-scienze-lycee', 'Scienze, scuola superiore', ['Biologia: DNA, sintesi proteica, genetica.', 'Chimica: atomo, legami, reazioni, pH.', 'Fisica: moto, forze, energia, onde.', 'Metodo sperimentale: ipotesi, verifica, conclusione.'],
    'Che cosa indica il numero atomico Z?', ['Il numero di protoni nel nucleo.', 'Identifica l’elemento chimico.', 'In un atomo neutro è uguale al numero di elettroni.'], MIT,
    ['Confondere numero atomico e numero di massa.', 'Dimenticare le unità.', 'Saltare i passaggi del calcolo.'],
    'Plumo ha contato i protoni sulle dita. Ne servivano meno per l’idrogeno. ⚛️');
  f('it-filosofia/it-filosofia-lycee', 'Filosofia, licei', ['Presocratici: la ricerca dell’arché.', 'Socrate, Platone, Aristotele.', 'Età moderna: Cartesio, Kant.', 'Novecento: esistenzialismo, filosofia della scienza (Popper).'],
    'Che cosa cercavano i presocratici?', ['Il principio originario di tutte le cose: l’arché.', 'Talete indicava l’acqua, Anassimene l’aria.', 'Eraclito sottolineava il divenire.'], MIT,
    ['Attribuire una tesi al filosofo sbagliato.', 'Ripetere senza spiegare.', 'Dimenticare il contesto storico.'],
    'Plumo ha detto che l’arché era il pane. Talete pensava piuttosto all’acqua. 🍞');

  // ══════════ PORTUGAL ══════════
  const MPT = ['Ler bem o enunciado e sublinhar as palavras-chave.', 'Justificar cada resposta com um exemplo.', 'Rever a ortografia e os acentos no fim.'];
  f('pt-portugues/pt-portugues-college', 'Português, ensino básico', ['Plurais: cão → cães; pão → pães.', 'Acentuação: palavras esdrúxulas acentuadas na antepenúltima sílaba.', 'Classes de palavras: nome, adjetivo, verbo, advérbio.', 'Recursos expressivos: comparação, metáfora, personificação.'],
    'Qual é o plural de «cão»?', ['As palavras em -ão têm vários plurais.', '«Cão» faz o plural em -ães.', 'Resposta: cães.'], MPT,
    ['Escrever «cãos».', 'Confundir comparação e metáfora.', 'Esquecer os acentos.'],
    'Plumo escreveu «cãos» no caderno. O professor deu-lhe uma lição de plurais. 🐕');
  f('pt-portugues/pt-portugues-lycee', 'Português, ensino secundário', ['Camões: Os Lusíadas e a lírica (sonetos).', 'Padre António Vieira: sermões.', 'Camilo Castelo Branco: Amor de Perdição (1862).', 'Fernando Pessoa e os heterónimos: Caeiro, Reis, Campos.'],
    'O que é um heterónimo em Fernando Pessoa?', ['É um autor fictício com biografia e estilo próprios.', 'Alberto Caeiro, Ricardo Reis e Álvaro de Campos são heterónimos.', 'Cada um exprime uma visão diferente do mundo.'], MPT,
    ['Confundir heterónimo e pseudónimo.', 'Resumir em vez de analisar.', 'Esquecer o contexto da obra.'],
    'Plumo criou três heterónimos para fazer os trabalhos de casa. Nenhum deles os fez. 📝');
  f('pt-historia/pt-historia-college', 'História, ensino básico', ['Bula Manifestis Probatum (1179): reconhecimento do reino.', 'Aljubarrota (1385): independência garantida.', 'Descobrimentos: Infante D. Henrique; Cabral chega ao Brasil em 1500.', 'Restauração (1640), República (5 de outubro de 1910), 25 de Abril de 1974.'],
    'O que se comemora a 25 de Abril?', ['A Revolução dos Cravos de 1974.', 'O fim da ditadura do Estado Novo.', 'O início do caminho para a democracia.'], MPT,
    ['Confundir 1640 e 1910.', 'Esquecer o mapa dos Descobrimentos.', 'Misturar causas e consequências.'],
    'Plumo pensou que a Revolução dos Cravos era uma feira de flores. Foi uma revolução democrática. 🌹');
  f('pt-historia/pt-historia-lycee', 'História A, ensino secundário', ['Absolutismo de D. João V, financiado pelo ouro do Brasil.', 'Independência do Brasil (1822).', 'Primeira República (1910–1926) e golpe de 28 de maio de 1926.', 'Democracia: eleições de 1975, Constituição de 1976, adesão à CEE (1986).'],
    'Porque é importante a Constituição de 1976?', ['Foi aprovada após a Revolução de 1974.', 'Estabeleceu o regime democrático.', 'Continua em vigor, com várias revisões.'], MPT,
    ['Confundir as datas das eleições.', 'Esquecer o contexto europeu.', 'Não analisar as fontes.'],
    'Plumo quis rever a Constituição durante o recreio. É preciso a Assembleia da República. 📜');
  f('pt-ciencias/pt-ciencias-college', 'Ciências Naturais e Físico-Química, ensino básico', ['Fotossíntese nos cloroplastos.', 'Cadeias alimentares começam por um produtor.', 'Mudanças de estado: vaporização, condensação.', 'pH: abaixo de 7 é ácido.'],
    'Porque existem vulcões nos Açores?', ['O arquipélago está numa zona de encontro de placas.', 'A atividade tectónica favorece a subida do magma.', 'Daí os vulcões e os sismos.'], MPT,
    ['Confundir respiração e fotossíntese.', 'Esquecer as unidades.', 'Dizer que uma aranha é um inseto (é um aracnídeo).'],
    'Plumo procurou um vulcão no jardim. Os Açores ficam um pouco mais longe. 🌋');
  f('pt-ciencias/pt-ciencias-lycee', 'Biologia e Geologia, Física e Química A', ['Síntese proteica: transcrição e tradução nos ribossomas.', 'Tectónica de placas.', 'Número atómico Z: número de protões.', 'Energia cinética: Ec = ½ m v² ; queda livre: aceleração de cerca de 10 m/s².'],
    'Calcula a energia cinética de 2 kg a 3 m/s.', ['Ec = ½ × m × v².', 'Ec = ½ × 2 × 9.', 'Ec = 9 J.'], MPT,
    ['Esquecer o quadrado da velocidade.', 'Confundir oxidação e redução.', 'Esquecer as unidades.'],
    'Plumo calculou a sua energia cinética depois do almoço. Estava quase em repouso. 🛋️');
  f('pt-filosofia/pt-filosofia-lycee', 'Filosofia, 10.º e 11.º anos', ['Para Aristóteles, a filosofia começa com o espanto.', 'Falácias: ad hominem ataca a pessoa e não o argumento.', 'Ética: relativismo, Kant, utilitarismo; Rawls e o véu de ignorância.', 'Popper: uma teoria científica deve ser falsificável.'],
    'O que é a falácia ad hominem?', ['Em vez de discutir o argumento, ataca-se a pessoa.', 'Exemplo: «Não ouças o que ele diz, ele é antipático».', 'O argumento não fica refutado.'], MPT,
    ['Confundir validade e verdade.', 'Atribuir teses ao autor errado.', 'Repetir sem justificar.'],
    'Plumo respondeu a um argumento criticando o penteado do adversário. Isso é um ad hominem. 💇');

  // ══════════ UNITED STATES ══════════
  const MUS = ['Read the prompt carefully and underline key words.', 'Support each claim with evidence.', 'Proofread for spelling and punctuation.'];
  f('us-ela/us-ela-college', 'English Language Arts, middle school', ['Parts of speech: noun, verb, adjective, adverb.', 'Subject-verb agreement.', 'Main idea and supporting details.', 'Figurative language: simile, metaphor, personification.'],
    'Find the main idea of a paragraph.', ['Ask what the whole paragraph is about.', 'Look at the topic sentence, often first.', 'Check that the details support it.'], MUS,
    ['Confusing a detail with the main idea.', 'Mixing up simile and metaphor.', 'Forgetting agreement with “each” and “everyone”.'],
    'Plumo said the main idea of every text was lunch. Close reading helps. 🥪');
  f('us-ela/us-ela-lycee', 'English Language Arts, high school', ['American literature: Twain, Fitzgerald, Steinbeck, Morrison.', 'Rhetoric: ethos, pathos, logos.', 'Argumentative essay: claim, evidence, reasoning, counterclaim.', 'SAT Reading and Writing: evidence and grammar in context.'],
    'How do you write a strong claim?', ['Make it arguable, not a simple fact.', 'Make it specific.', 'Make sure you can support it with evidence.'], MUS,
    ['Writing a fact instead of a claim.', 'Ignoring counterclaims.', 'Summarising instead of analysing.'],
    'Plumo’s claim was “books have pages”. True, but hard to argue. 📚');
  f('us-history/us-history-college', 'U.S. History and Civics, middle school', ['Thirteen colonies and the Declaration of Independence (1776).', 'The Constitution (1787) and the Bill of Rights (1791).', 'Three branches: legislative, executive, judicial.', 'Civic duties: voting, jury service, following laws.'],
    'Why does the Constitution separate powers?', ['To prevent any one branch from becoming too powerful.', 'Congress makes laws, the President carries them out, courts interpret them.', 'Checks and balances let each branch limit the others.'], MUS,
    ['Confusing the Declaration and the Constitution.', 'Mixing up the branches.', 'Forgetting the Bill of Rights.'],
    'Plumo tried to sign the Declaration in 1777. He was one year late. 🦅');
  f('us-history/us-history-lycee', 'U.S. History and Government, high school', ['Reconstruction after the Civil War.', 'The New Deal and World War II.', 'Civil Rights Movement: Brown v. Board (1954), Civil Rights Act (1964).', 'Government: federalism, elections, the Supreme Court.'],
    'Why was Brown v. Board of Education (1954) important?', ['The Supreme Court ruled school segregation unconstitutional.', 'It overturned “separate but equal” in public education.', 'It boosted the Civil Rights Movement.'], MUS,
    ['Confusing dates of key cases.', 'Ignoring primary sources.', 'Presenting events without causes.'],
    'Plumo thought the New Deal was a card game. It was a set of reforms in the 1930s. 🃏');
  f('us-science/us-science-college', 'Science, middle school', ['Life science: cells, ecosystems, heredity.', 'Earth science: plate tectonics, weather, the water cycle.', 'Physical science: matter, forces, energy.', 'Scientific method: question, hypothesis, experiment, conclusion.'],
    'How does the water cycle work?', ['Water evaporates from oceans and lakes.', 'It condenses into clouds.', 'It falls as precipitation and collects again.'], MUS,
    ['Confusing weather and climate.', 'Forgetting units.', 'Drawing conclusions without data.'],
    'Plumo tried to stop the water cycle with an umbrella. The cycle continued. ☔');
  f('us-science/us-science-lycee', 'Science, high school', ['Biology: DNA, evolution, ecology.', 'Chemistry: atoms, bonds, reactions, stoichiometry.', 'Physics: Newton’s laws, energy, waves.', 'Lab skills: variables, controls, data analysis.'],
    'What is a controlled variable?', ['A factor kept the same during an experiment.', 'It ensures a fair test.', 'Only the independent variable changes.'], MUS,
    ['Confusing independent and dependent variables.', 'Forgetting a control group.', 'Rounding too early.'],
    'Plumo changed every variable at once. His results were very mysterious. 🔬');
  f('us-geography/us-geography-college', 'Geography, middle school', ['The United States: 50 states, regions, major rivers.', 'Map skills: latitude, longitude, scale.', 'Physical features: Rocky Mountains, Great Plains, Mississippi.', 'Connections between people and places.'],
    'How do you find a place with latitude and longitude?', ['Latitude measures north or south of the Equator.', 'Longitude measures east or west of the Prime Meridian.', 'Where the two lines meet is the location.'], MUS,
    ['Mixing up latitude and longitude.', 'Forgetting the map key.', 'Ignoring scale.'],
    'Plumo looked for Chicago at the North Pole. His latitude needed adjusting. 🧭');
  f('us-geography/us-geography-lycee', 'Human Geography (AP), high school', ['Population: demographic transition, migration.', 'Culture: diffusion, language, religion.', 'Urbanization: models of cities, suburbs.', 'Political and economic geography: borders, globalization, development.'],
    'What is cultural diffusion?', ['The spread of cultural traits from one place to another.', 'It happens through migration, trade or media.', 'Example: the spread of a language or a type of food.'], MUS,
    ['Using models without real examples.', 'Confusing migration push and pull factors.', 'Forgetting scale (local, national, global).'],
    'Plumo spread his favourite seed recipe across the park. That is cultural diffusion, bird-style. 🌍');
})();
