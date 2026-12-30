// v15.40 : interface des espaces 3D dans la langue de l'appli (en, es, de, it, pt).
// La langue vient du profil d'Ami des mots (amidesmots:v2 → ui) ou de ?lang=xx.
// Seuls les boutons, menus, titres, consignes et quiz sont traduits ici ; les fiches détaillées restent en français.
(function(){
  'use strict';
  const RANG = { en:0, es:1, de:2, it:3, pt:4 };
  function langue(){
    try{ const q = new URLSearchParams(location.search).get('lang'); if(q && (q === 'fr' || q in RANG)) return q; }catch(e){}
    try{ const d = JSON.parse(localStorage.getItem('amidesmots:v2')); if(d && typeof d.ui === 'string') return d.ui; }catch(e){}
    return 'fr';
  }
  const l = langue();
  window.LANGUE_3D = (l in RANG) ? l : 'fr';
  if(!(l in RANG)){ window.T3D = fr => fr; window.TRADUIRE_3D = o => o; return; }
  const r = RANG[l];
  // v15.42 : fiches traduites de l'espace (data-trad="univers" sur la balise de ce script) : chargées tout de suite,
  // avant les données et la 3D, seulement dans la langue choisie (le français ne télécharge rien de plus).
  const espace = document.currentScript && document.currentScript.dataset.trad;
  if(espace && /^[a-z-]+$/.test(espace)) document.write('<script src="js/trad-3d/' + espace + '-' + l + '.js"><\/script>');
  const T = {
  "Ami des mots — Atelier du bâtiment en 3D":["Ami des mots — 3D building workshop", "Ami des mots — Taller de edificación en 3D", "Ami des mots — 3D-Werkstatt Gebäudetechnik", "Ami des mots — Laboratorio edilizia in 3D", "Ami des mots — Oficina de construção em 3D"],
  "Ami des mots — Atelier du prototypiste en 3D":["Ami des mots — 3D prototype workshop", "Ami des mots — Taller del prototipista en 3D", "Ami des mots — 3D-Prototypenwerkstatt", "Ami des mots — Laboratorio del prototipista in 3D", "Ami des mots — Oficina do prototipista em 3D"],
  "Ami des mots — Atlas anatomique 3D (Médecine et Infirmier)":["Ami des mots — 3D anatomy atlas (Medicine and Nursing)", "Ami des mots — Atlas anatómico 3D (Medicina y Enfermería)", "Ami des mots — 3D-Anatomieatlas (Medizin und Pflege)", "Ami des mots — Atlante anatomico 3D (Medicina e Infermieristica)", "Ami des mots — Atlas anatómico 3D (Medicina e Enfermagem)"],
  "Ami des mots — Galerie 3D : espace et aéronautique":["Ami des mots — 3D gallery: space and aeronautics", "Ami des mots — Galería 3D: espacio y aeronáutica", "Ami des mots — 3D-Galerie: Raumfahrt und Luftfahrt", "Ami des mots — Galleria 3D: spazio e aeronautica", "Ami des mots — Galeria 3D: espaço e aeronáutica"],
  "Ami des mots — Système solaire et Univers en 3D":["Ami des mots — Solar system and Universe in 3D", "Ami des mots — Sistema solar y Universo en 3D", "Ami des mots — Sonnensystem und Universum in 3D", "Ami des mots — Sistema solare e Universo in 3D", "Ami des mots — Sistema solar e Universo em 3D"],
  "🔧 Atelier du bâtiment en 3D":["🔧 3D building workshop", "🔧 Taller de edificación en 3D", "🔧 3D-Werkstatt Gebäudetechnik", "🔧 Laboratorio edilizia in 3D", "🔧 Oficina de construção em 3D"],
  "🛠️ Atelier du prototypiste en 3D":["🛠️ 3D prototype workshop", "🛠️ Taller del prototipista en 3D", "🛠️ 3D-Prototypenwerkstatt", "🛠️ Laboratorio del prototipista in 3D", "🛠️ Oficina do prototipista em 3D"],
  "🩺 Atlas anatomique 3D":["🩺 3D anatomy atlas", "🩺 Atlas anatómico 3D", "🩺 3D-Anatomieatlas", "🩺 Atlante anatomico 3D", "🩺 Atlas anatómico 3D"],
  "🛰️ Galerie 3D":["🛰️ 3D gallery", "🛰️ Galería 3D", "🛰️ 3D-Galerie", "🛰️ Galleria 3D", "🛰️ Galeria 3D"],
  "🛰️ Galerie 3D : espace et aéronautique":["🛰️ 3D gallery: space and aeronautics", "🛰️ Galería 3D: espacio y aeronáutica", "🛰️ 3D-Galerie: Raumfahrt und Luftfahrt", "🛰️ Galleria 3D: spazio e aeronautica", "🛰️ Galeria 3D: espaço e aeronáutica"],
  "🪐 Système solaire et Univers en 3D":["🪐 Solar system and Universe in 3D", "🪐 Sistema solar y Universo en 3D", "🪐 Sonnensystem und Universum in 3D", "🪐 Sistema solare e Universo in 3D", "🪐 Sistema solar e Universo em 3D"],
  "← Retour à Ami des mots":["← Back to Ami des mots", "← Volver a Ami des mots", "← Zurück zu Ami des mots", "← Torna ad Ami des mots", "← Voltar ao Ami des mots"],
  "Chargement de la galerie spatiale…":["Loading the space gallery…", "Cargando la galería espacial…", "Weltraumgalerie wird geladen…", "Caricamento della galleria spaziale…", "A carregar a galeria espacial…"],
  "Chargement du corps humain en 3D…":["Loading the human body in 3D…", "Cargando el cuerpo humano en 3D…", "Der menschliche Körper in 3D wird geladen…", "Caricamento del corpo umano in 3D…", "A carregar o corpo humano em 3D…"],
  "Chargement du modèle…":["Loading the model…", "Cargando el modelo…", "Modell wird geladen…", "Caricamento del modello…", "A carregar o modelo…"],
  "Chargement du modèle réaliste…":["Loading the realistic model…", "Cargando el modelo realista…", "Realistisches Modell wird geladen…", "Caricamento del modello realistico…", "A carregar o modelo realista…"],
  "Préparation de l’atelier du bâtiment en 3D…":["Preparing the 3D building workshop…", "Preparando el taller de edificación en 3D…", "Die 3D-Werkstatt Gebäudetechnik wird vorbereitet…", "Preparazione del laboratorio edilizia in 3D…", "A preparar a oficina de construção em 3D…"],
  "Préparation de l’atelier en 3D…":["Preparing the 3D workshop…", "Preparando el taller en 3D…", "Die 3D-Werkstatt wird vorbereitet…", "Preparazione del laboratorio in 3D…", "A preparar a oficina em 3D…"],
  "Préparation du système solaire en 3D…":["Preparing the solar system in 3D…", "Preparando el sistema solar en 3D…", "Das Sonnensystem in 3D wird vorbereitet…", "Preparazione del sistema solare in 3D…", "A preparar o sistema solar em 3D…"],
  "environ 6 Mo, quelques secondes":["about 6 MB, a few seconds", "unos 6 MB, unos segundos", "etwa 6 MB, ein paar Sekunden", "circa 6 MB, qualche secondo", "cerca de 6 MB, alguns segundos"],
  "textures générées sur ton appareil, quelques secondes":["textures generated on your device, a few seconds", "texturas generadas en tu dispositivo, unos segundos", "Texturen werden auf deinem Gerät erzeugt, ein paar Sekunden", "texture generate sul tuo dispositivo, qualche secondo", "texturas geradas no teu dispositivo, alguns segundos"],
  "Ce modèle n’a pas pu être chargé. Vérifie ta connexion.":["This model could not be loaded. Check your connection.", "No se ha podido cargar este modelo. Comprueba tu conexión.", "Dieses Modell konnte nicht geladen werden. Prüfe deine Verbindung.", "Non è stato possibile caricare questo modello. Controlla la connessione.", "Não foi possível carregar este modelo. Verifica a tua ligação."],
  "⏳ En cours…":["⏳ In progress…", "⏳ En curso…", "⏳ Läuft…", "⏳ In corso…", "⏳ Em curso…"],
  "Affichage":["Display", "Visualización", "Anzeige", "Visualizzazione", "Visualização"],
  "Astres":["Celestial bodies", "Astros", "Himmelskörper", "Astri", "Astros"],
  "Chapitres":["Chapters", "Capítulos", "Kapitel", "Capitoli", "Capítulos"],
  "Comprendre":["Understand", "Comprender", "Verstehen", "Capire", "Compreender"],
  "Explorer":["Explore", "Explorar", "Entdecken", "Esplorare", "Explorar"],
  "Fiche":["Info card", "Ficha", "Steckbrief", "Scheda", "Ficha"],
  "Gestes":["Procedures", "Técnicas", "Handgriffe", "Procedure", "Procedimentos"],
  "Maladies":["Diseases", "Enfermedades", "Krankheiten", "Malattie", "Doenças"],
  "Maquette":["Model", "Maqueta", "Modell", "Modellino", "Maqueta"],
  "Modèle":["Model", "Modelo", "Modell", "Modello", "Modelo"],
  "Organes":["Organs", "Órganos", "Organe", "Organi", "Órgãos"],
  "Outils":["Tools", "Herramientas", "Werkzeuge", "Strumenti", "Ferramentas"],
  "Pièces":["Parts", "Piezas", "Bauteile", "Componenti", "Peças"],
  "Quiz":["Quiz", "Quiz", "Quiz", "Quiz", "Quiz"],
  "Systèmes":["Systems", "Sistemas", "Systeme", "Sistemi", "Sistemas"],
  "Temps":["Time", "Tiempo", "Zeit", "Tempo", "Tempo"],
  "Vue":["View", "Vista", "Ansicht", "Vista", "Vista"],
  "Échelle":["Scale", "Escala", "Maßstab", "Scala", "Escala"],
  "Rythme":["Heart rate", "Ritmo", "Rhythmus", "Ritmo", "Ritmo"],
  "Pouls":["Pulse", "Pulso", "Puls", "Polso", "Pulso"],
  "Agrandir":["Zoom in", "Ampliar", "Vergrößern", "Ingrandisci", "Ampliar"],
  "Rétrécir":["Zoom out", "Reducir", "Verkleinern", "Rimpicciolisci", "Reduzir"],
  "Zoom":["Zoom", "Zoom", "Zoom", "Zoom", "Zoom"],
  "Zoom de 0 à 100 %":["Zoom from 0 to 100%", "Zoom de 0 a 100 %", "Zoom von 0 bis 100 %", "Zoom da 0 a 100%", "Zoom de 0 a 100 %"],
  "Réduire ou agrandir":["Collapse or expand", "Plegar o desplegar", "Ein- oder ausklappen", "Riduci o espandi", "Recolher ou expandir"],
  "Fermer":["Close", "Cerrar", "Schließen", "Chiudi", "Fechar"],
  "DÉPLACER":["MOVE", "MOVER", "BEWEGEN", "SPOSTA", "MOVER"],
  "Déplacer la vue":["Move the view", "Mover la vista", "Ansicht verschieben", "Sposta la vista", "Mover a vista"],
  "Déplacer la vue vers le haut":["Move the view up", "Mover la vista hacia arriba", "Ansicht nach oben verschieben", "Sposta la vista in alto", "Mover a vista para cima"],
  "Déplacer la vue vers le bas":["Move the view down", "Mover la vista hacia abajo", "Ansicht nach unten verschieben", "Sposta la vista in basso", "Mover a vista para baixo"],
  "Déplacer la vue vers la gauche":["Move the view left", "Mover la vista hacia la izquierda", "Ansicht nach links verschieben", "Sposta la vista a sinistra", "Mover a vista para a esquerda"],
  "Déplacer la vue vers la droite":["Move the view right", "Mover la vista hacia la derecha", "Ansicht nach rechts verschieben", "Sposta la vista a destra", "Mover a vista para a direita"],
  "Recentrer la vue":["Recenter the view", "Recentrar la vista", "Ansicht zentrieren", "Ricentra la vista", "Recentrar a vista"],
  "Afficher ou masquer les flèches de déplacement":["Show or hide the movement arrows", "Mostrar u ocultar las flechas de desplazamiento", "Pfeile zum Verschieben ein- oder ausblenden", "Mostra o nascondi le frecce di spostamento", "Mostrar ou ocultar as setas de deslocação"],
  "Recentrer":["Recenter", "Recentrar", "Zentrieren", "Ricentra", "Recentrar"],
  "Couper":["Cut", "Cortar", "Schneiden", "Seziona", "Cortar"],
  "Coupe":["Section", "Corte", "Schnitt", "Sezione", "Corte"],
  "Coupe de la pièce de 0 à 100 %":["Cut through the part from 0 to 100%", "Corte de la pieza de 0 a 100 %", "Schnitt durch das Bauteil von 0 bis 100 %", "Sezione del componente da 0 a 100%", "Corte da peça de 0 a 100 %"],
  "aucune":["none", "ninguno", "keiner", "nessuna", "nenhum"],
  "sans coupe":["no section", "sin corte", "ohne Schnitt", "senza sezione", "sem corte"],
  "de face":["front", "frontal", "von vorn", "frontale", "de frente"],
  "de profil":["side", "lateral", "seitlich", "laterale", "de perfil"],
  "horizontale":["horizontal", "horizontal", "waagerecht", "orizzontale", "horizontal"],
  "de face (frontale)":["front (frontal)", "frontal (coronal)", "von vorn (frontal)", "frontale (coronale)", "de frente (frontal)"],
  "de profil (sagittale)":["side (sagittal)", "lateral (sagital)", "seitlich (sagittal)", "laterale (sagittale)", "de perfil (sagital)"],
  "horizontale (axiale)":["horizontal (axial)", "horizontal (axial)", "waagerecht (axial)", "orizzontale (assiale)", "horizontal (axial)"],
  "Face":["Front", "Frente", "Vorne", "Fronte", "Frente"],
  "Dos":["Back", "Espalda", "Rücken", "Schiena", "Costas"],
  "Profil":["Side", "Perfil", "Profil", "Profilo", "Perfil"],
  "Marche":["Walking", "Caminar", "Gehen", "Camminata", "Caminhada"],
  "Repos":["Rest", "Reposo", "Ruhe", "Riposo", "Repouso"],
  "Sommeil":["Sleep", "Sueño", "Schlaf", "Sonno", "Sono"],
  "Effort intense":["Intense effort", "Esfuerzo intenso", "Starke Anstrengung", "Sforzo intenso", "Esforço intenso"],
  "Pause":["Pause", "Pausa", "Pause", "Pausa", "Pausa"],
  "Injection":["Injection", "Inyección", "Injektion", "Iniezione", "Injeção"],
  "Perfuser":["IV line", "Vía intravenosa", "Infusion", "Flebo", "Perfusão"],
  "Noms":["Names", "Nombres", "Namen", "Nomi", "Nomes"],
  "Orbites":["Orbits", "Órbitas", "Umlaufbahnen", "Orbite", "Órbitas"],
  "Lunes principales":["Main moons", "Lunas principales", "Wichtigste Monde", "Lune principali", "Luas principais"],
  "Ceinture d’astéroïdes et de Kuiper":["Asteroid and Kuiper belts", "Cinturón de asteroides y de Kuiper", "Asteroiden- und Kuipergürtel", "Fascia degli asteroidi e di Kuiper", "Cintura de asteroides e de Kuiper"],
  "Distances à l’échelle réelle":["Distances to real scale", "Distancias a escala real", "Entfernungen im echten Maßstab", "Distanze in scala reale", "Distâncias à escala real"],
  "Vitesse du temps":["Speed of time", "Velocidad del tiempo", "Zeitgeschwindigkeit", "Velocità del tempo", "Velocidade do tempo"],
  "Rotation automatique":["Automatic rotation", "Rotación automática", "Automatische Drehung", "Rotazione automatica", "Rotação automática"],
  "🔄 Rotation automatique":["🔄 Automatic rotation", "🔄 Rotación automática", "🔄 Automatische Drehung", "🔄 Rotazione automatica", "🔄 Rotação automática"],
  "Vue éclatée":["Exploded view", "Vista despiezada", "Explosionsansicht", "Vista esplosa", "Vista explodida"],
  "Animation (fluides, ventilateurs)":["Animation (fluids, fans)", "Animación (fluidos, ventiladores)", "Animation (Flüssigkeiten, Lüfter)", "Animazione (fluidi, ventole)", "Animação (fluidos, ventiladores)"],
  "Couleurs des matériaux":["Material colours", "Colores de los materiales", "Materialfarben", "Colori dei materiali", "Cores dos materiais"],
  "Flux d’air":["Airflow", "Flujo de aire", "Luftstrom", "Flusso d’aria", "Fluxo de ar"],
  "Pièces tournantes en mouvement":["Rotating parts in motion", "Piezas giratorias en movimiento", "Drehende Teile in Bewegung", "Parti rotanti in movimento", "Peças rotativas em movimento"],
  "Noms des parties et repères":["Names of parts and landmarks", "Nombres de las partes y referencias", "Namen der Teile und Orientierungspunkte", "Nomi delle parti e punti di riferimento", "Nomes das partes e pontos de referência"],
  "Noms des pièces (sinon : survole une pièce)":["Part names (otherwise: hover over a part)", "Nombres de las piezas (si no: pasa por encima de una pieza)", "Namen der Bauteile (sonst: mit der Maus über ein Bauteil fahren)", "Nomi dei componenti (altrimenti: passa sopra un componente)", "Nomes das peças (senão: passa por cima de uma peça)"],
  "Étiquettes des organes et des os":["Labels for organs and bones", "Etiquetas de órganos y huesos", "Beschriftung der Organe und Knochen", "Etichette di organi e ossa", "Etiquetas dos órgãos e ossos"],
  "Transparence de la peau":["Skin transparency", "Transparencia de la piel", "Transparenz der Haut", "Trasparenza della pelle", "Transparência da pele"],
  "Rendu haute qualité (ombres de contact)":["High-quality rendering (contact shadows)", "Renderizado de alta calidad (sombras de contacto)", "Hochwertige Darstellung (Kontaktschatten)", "Rendering di alta qualità (ombre di contatto)", "Renderização de alta qualidade (sombras de contacto)"],
  "Ultra, proche de la 4K (ordinateur puissant)":["Ultra, close to 4K (powerful computer)", "Ultra, cerca del 4K (ordenador potente)", "Ultra, nahe an 4K (leistungsstarker Computer)", "Ultra, vicino al 4K (computer potente)", "Ultra, perto de 4K (computador potente)"],
  "Tissus vivants (vaisseaux, fibres, os poreux, reflets humides)":["Living tissue (vessels, fibres, porous bone, wet sheen)", "Tejidos vivos (vasos, fibras, hueso poroso, brillo húmedo)", "Lebendes Gewebe (Gefäße, Fasern, poröser Knochen, feuchter Glanz)", "Tessuti vivi (vasi, fibre, osso poroso, riflessi umidi)", "Tecidos vivos (vasos, fibras, osso poroso, brilho húmido)"],
  "Mode chauffage (cycle inversé)":["Heating mode (reversed cycle)", "Modo calefacción (ciclo invertido)", "Heizbetrieb (umgekehrter Kreislauf)", "Modalità riscaldamento (ciclo invertito)", "Modo aquecimento (ciclo invertido)"],
  "Vue en coupe (écorché) : structure, cabine et systèmes intérieurs":["Cutaway view: structure, cabin and internal systems", "Vista en corte: estructura, cabina y sistemas interiores", "Schnittansicht: Struktur, Kabine und innere Systeme", "Vista in sezione: struttura, cabina e sistemi interni", "Vista em corte: estrutura, cabina e sistemas interiores"],
  "Circulation du sang (artères → / veines ←)":["Blood flow (arteries → / veins ←)", "Circulación de la sangre (arterias → / venas ←)", "Blutkreislauf (Arterien → / Venen ←)", "Circolazione del sangue (arterie → / vene ←)", "Circulação do sangue (artérias → / veias ←)"],
  "Artères coronaires":["Coronary arteries", "Arterias coronarias", "Herzkranzgefäße", "Arterie coronarie", "Artérias coronárias"],
  "Cœur":["Heart", "Corazón", "Herz", "Cuore", "Coração"],
  "Question suivante":["Next question", "Siguiente pregunta", "Nächste Frage", "Domanda successiva", "Pergunta seguinte"],
  "▶ Animation":["▶ Animation", "▶ Animación", "▶ Animation", "▶ Animazione", "▶ Animação"],
  "▾ Options":["▾ Options", "▾ Opciones", "▾ Optionen", "▾ Opzioni", "▾ Opções"],
  "⚙️ Options et systèmes":["⚙️ Options and systems", "⚙️ Opciones y sistemas", "⚙️ Optionen und Systeme", "⚙️ Opzioni e sistemi", "⚙️ Opções e sistemas"],
  "☰ Menu de l’atlas ▾":["☰ Atlas menu ▾", "☰ Menú del atlas ▾", "☰ Atlas-Menü ▾", "☰ Menu dell’atlante ▾", "☰ Menu do atlas ▾"],
  "▴ Réduire":["▴ Collapse", "▴ Reducir", "▴ Einklappen", "▴ Riduci", "▴ Reduzir"],
  "Réduire le menu pour voir tout l’organe":["Collapse the menu to see the whole organ", "Reducir el menú para ver todo el órgano", "Menü einklappen, um das ganze Organ zu sehen", "Riduci il menu per vedere tutto l’organo", "Reduzir o menu para ver todo o órgão"],
  "Réduire le menu":["Collapse the menu", "Reducir el menú", "Menü einklappen", "Riduci il menu", "Reduzir o menu"],
  "✕ Fermer les options":["✕ Close options", "✕ Cerrar las opciones", "✕ Optionen schließen", "✕ Chiudi le opzioni", "✕ Fechar as opções"],
  "⏸ Arrêter le battement":["⏸ Stop the heartbeat", "⏸ Detener el latido", "⏸ Herzschlag anhalten", "⏸ Ferma il battito", "⏸ Parar o batimento"],
  "▶ Faire battre":["▶ Make it beat", "▶ Hacerlo latir", "▶ Schlagen lassen", "▶ Fallo battere", "▶ Pôr a bater"],
  "↔ Coucher à l’horizontale":["↔ Lay flat", "↔ Tumbar en horizontal", "↔ Waagerecht hinlegen", "↔ Metti in orizzontale", "↔ Deitar na horizontal"],
  "↕ Remettre debout":["↕ Stand upright", "↕ Poner de pie", "↕ Wieder aufstellen", "↕ Rimetti in piedi", "↕ Pôr de pé"],
  "↩ Remettre dans le corps":["↩ Put back in the body", "↩ Volver a colocar en el cuerpo", "↩ Zurück in den Körper", "↩ Rimetti nel corpo", "↩ Voltar a pôr no corpo"],
  "↩ Revenir à l’ensemble":["↩ Back to the whole", "↩ Volver al conjunto", "↩ Zurück zur Gesamtansicht", "↩ Torna all’insieme", "↩ Voltar ao conjunto"],
  "🔬 Sortir un organe":["🔬 Take out an organ", "🔬 Sacar un órgano", "🔬 Ein Organ herausnehmen", "🔬 Estrai un organo", "🔬 Retirar um órgão"],
  "🔍 Examen :":["🔍 Examination:", "🔍 Exploración:", "🔍 Untersuchung:", "🔍 Esame:", "🔍 Exame:"],
  "📷 Enregistrer une image 4K":["📷 Save a 4K image", "📷 Guardar una imagen 4K", "📷 4K-Bild speichern", "📷 Salva un’immagine 4K", "📷 Guardar uma imagem 4K"],
  "📷 Modèle réaliste":["📷 Realistic model", "📷 Modelo realista", "📷 Realistisches Modell", "📷 Modello realistico", "📷 Modelo realista"],
  "📷 Revenir au modèle réaliste (vue éclatée à 0 %)":["📷 Back to the realistic model (exploded view at 0%)", "📷 Volver al modelo realista (vista despiezada al 0 %)", "📷 Zurück zum realistischen Modell (Explosionsansicht bei 0 %)", "📷 Torna al modello realistico (vista esplosa allo 0%)", "📷 Voltar ao modelo realista (vista explodida a 0 %)"],
  "🧩 Maquette pédagogique":["🧩 Teaching model", "🧩 Maqueta didáctica", "🧩 Lernmodell", "🧩 Modellino didattico", "🧩 Maqueta pedagógica"],
  "🧩 Maquette pédagogique (toutes les pièces et animations)":["🧩 Teaching model (all parts and animations)", "🧩 Maqueta didáctica (todas las piezas y animaciones)", "🧩 Lernmodell (alle Bauteile und Animationen)", "🧩 Modellino didattico (tutti i componenti e le animazioni)", "🧩 Maqueta pedagógica (todas as peças e animações)"],
  "☀️ Studio clair (fond clair, ombre douce)":["☀️ Light studio (light background, soft shadow)", "☀️ Estudio claro (fondo claro, sombra suave)", "☀️ Helles Studio (heller Hintergrund, weicher Schatten)", "☀️ Studio chiaro (sfondo chiaro, ombra morbida)", "☀️ Estúdio claro (fundo claro, sombra suave)"],
  "🌌 Fond étoilé (sinon studio sombre)":["🌌 Starry background (otherwise dark studio)", "🌌 Fondo estrellado (si no, estudio oscuro)", "🌌 Sternenhimmel (sonst dunkles Studio)", "🌌 Sfondo stellato (altrimenti studio scuro)", "🌌 Fundo estrelado (senão estúdio escuro)"],
  "🐢 Ralenti (×0,3)":["🐢 Slow motion (×0.3)", "🐢 Cámara lenta (×0,3)", "🐢 Zeitlupe (×0,3)", "🐢 Rallentatore (×0,3)", "🐢 Câmara lenta (×0,3)"],
  "✨ Ultra : définition maximale, ombres fines, caméra cinéma":["✨ Ultra: maximum resolution, fine shadows, cinematic camera", "✨ Ultra: definición máxima, sombras finas, cámara de cine", "✨ Ultra: maximale Auflösung, feine Schatten, Kinokamera", "✨ Ultra: definizione massima, ombre fini, telecamera cinematografica", "✨ Ultra: definição máxima, sombras finas, câmara de cinema"],
  "✨ Ultra : halo du Soleil, contours lissés":["✨ Ultra: Sun glow, smoothed edges", "✨ Ultra: halo del Sol, contornos suavizados", "✨ Ultra: Halo der Sonne, geglättete Kanten", "✨ Ultra: alone del Sole, contorni levigati", "✨ Ultra: halo do Sol, contornos suavizados"],
  "✨ Ultra : halo lumineux, contours lissés, caméra cinéma":["✨ Ultra: light glow, smoothed edges, cinematic camera", "✨ Ultra: halo luminoso, contornos suavizados, cámara de cine", "✨ Ultra: Leuchthalo, geglättete Kanten, Kinokamera", "✨ Ultra: alone luminoso, contorni levigati, telecamera cinematografica", "✨ Ultra: halo luminoso, contornos suavizados, câmara de cinema"],
  "🎯 Lancer le quiz : trouve la pièce":["🎯 Start the quiz: find the part", "🎯 Empezar el quiz: encuentra la pieza", "🎯 Quiz starten: finde das Bauteil", "🎯 Avvia il quiz: trova il componente", "🎯 Começar o quiz: encontra a peça"],
  "🎯 Lancer le quiz : trouve l’astre":["🎯 Start the quiz: find the celestial body", "🎯 Empezar el quiz: encuentra el astro", "🎯 Quiz starten: finde den Himmelskörper", "🎯 Avvia il quiz: trova l’astro", "🎯 Começar o quiz: encontra o astro"],
  "🎯 Quiz : reconnais l’engin":["🎯 Quiz: recognise the craft", "🎯 Quiz: reconoce el vehículo", "🎯 Quiz: Erkenne das Fahrzeug", "🎯 Quiz: riconosci il veicolo", "🎯 Quiz: reconhece o veículo"],
  "⏹️ Arrêter le quiz":["⏹️ Stop the quiz", "⏹️ Detener el quiz", "⏹️ Quiz beenden", "⏹️ Ferma il quiz", "⏹️ Parar o quiz"],
  "🫁 Corps vivant":["🫁 Living body", "🫁 Cuerpo vivo", "🫁 Lebender Körper", "🫁 Corpo vivo", "🫁 Corpo vivo"],
  "🫀 Battements du cœur":["🫀 Heartbeat", "🫀 Latidos del corazón", "🫀 Herzschlag", "🫀 Battito del cuore", "🫀 Batimentos do coração"],
  "🫁 Respiration (poumons, diaphragme)":["🫁 Breathing (lungs, diaphragm)", "🫁 Respiración (pulmones, diafragma)", "🫁 Atmung (Lunge, Zwerchfell)", "🫁 Respirazione (polmoni, diaframma)", "🫁 Respiração (pulmões, diafragma)"],
  "🍽️ Digestion (péristaltisme)":["🍽️ Digestion (peristalsis)", "🍽️ Digestión (peristaltismo)", "🍽️ Verdauung (Peristaltik)", "🍽️ Digestione (peristalsi)", "🍽️ Digestão (peristaltismo)"],
  "🩸 Flux sanguin":["🩸 Blood flow", "🩸 Flujo sanguíneo", "🩸 Blutfluss", "🩸 Flusso sanguigno", "🩸 Fluxo sanguíneo"],
  "⚡ Influx nerveux":["⚡ Nerve impulse", "⚡ Impulso nervioso", "⚡ Nervenimpuls", "⚡ Impulso nervoso", "⚡ Impulso nervoso"],
  "💉 Injection IM dans le deltoïde":["💉 IM injection into the deltoid", "💉 Inyección IM en el deltoides", "💉 i.m.-Injektion in den Deltamuskel", "💉 Iniezione IM nel deltoide", "💉 Injeção IM no deltoide"],
  "💉 Injection IM, vaste latéral":["💉 IM injection, vastus lateralis", "💉 Inyección IM, vasto lateral", "💉 i.m.-Injektion, Musculus vastus lateralis", "💉 Iniezione IM, vasto laterale", "💉 Injeção IM, vasto lateral"],
  "💉 Pose de cathéter au pli du coude":["💉 Inserting a cannula at the crook of the elbow", "💉 Colocación de un catéter en el pliegue del codo", "💉 Legen eines Venenkatheters in der Ellenbeuge", "💉 Posizionamento di un catetere nella piega del gomito", "💉 Colocação de cateter na prega do cotovelo"],
  "⚡ Tableau électrique":["⚡ Electrical panel", "⚡ Cuadro eléctrico", "⚡ Sicherungskasten", "⚡ Quadro elettrico", "⚡ Quadro elétrico"],
  "🔥 Chaudière murale":["🔥 Wall-mounted boiler", "🔥 Caldera mural", "🔥 Wandheizkessel", "🔥 Caldaia murale", "🔥 Caldeira mural"],
  "❄️ Climatiseur split":["❄️ Split air conditioner", "❄️ Aire acondicionado split", "❄️ Split-Klimagerät", "❄️ Condizionatore split", "❄️ Ar condicionado split"],
  "🔁 Circuit frigorifique":["🔁 Refrigeration circuit", "🔁 Circuito frigorífico", "🔁 Kältekreislauf", "🔁 Circuito frigorifero", "🔁 Circuito frigorífico"],
  "✈️ Avion de ligne":["✈️ Airliner", "✈️ Avión de pasajeros", "✈️ Verkehrsflugzeug", "✈️ Aereo di linea", "✈️ Avião de passageiros"],
  "🌀 Turboréacteur":["🌀 Turbofan engine", "🌀 Turborreactor", "🌀 Turbofan-Triebwerk", "🌀 Turboreattore", "🌀 Turborreator"],
  "🔆 Open Fan":["🔆 Open Fan", "🔆 Open Fan", "🔆 Open Fan", "🔆 Open Fan", "🔆 Open Fan"],
  "💧 Avion à hydrogène":["💧 Hydrogen aircraft", "💧 Avión de hidrógeno", "💧 Wasserstoffflugzeug", "💧 Aereo a idrogeno", "💧 Avião a hidrogénio"],
  "🚁 Hélicoptère":["🚁 Helicopter", "🚁 Helicóptero", "🚁 Hubschrauber", "🚁 Elicottero", "🚁 Helicóptero"],
  "🚀 Lanceur spatial":["🚀 Space launcher", "🚀 Lanzador espacial", "🚀 Trägerrakete", "🚀 Lanciatore spaziale", "🚀 Lançador espacial"],
  "🛬 Lanceur réutilisable":["🛬 Reusable launcher", "🛬 Lanzador reutilizable", "🛬 Wiederverwendbare Rakete", "🛬 Lanciatore riutilizzabile", "🛬 Lançador reutilizável"],
  "🛰️ Satellite":["🛰️ Satellite", "🛰️ Satélite", "🛰️ Satellit", "🛰️ Satellite", "🛰️ Satélite"],
  "🛸 Station spatiale":["🛸 Space station", "🛸 Estación espacial", "🛸 Raumstation", "🛸 Stazione spaziale", "🛸 Estação espacial"],
  "🔴 Rover martien":["🔴 Mars rover", "🔴 Róver marciano", "🔴 Marsrover", "🔴 Rover marziano", "🔴 Rover marciano"],
  "🌙 Capsule et module de service":["🌙 Capsule and service module", "🌙 Cápsula y módulo de servicio", "🌙 Kapsel und Servicemodul", "🌙 Capsula e modulo di servizio", "🌙 Cápsula e módulo de serviço"],
  "☀️ Système solaire":["☀️ Solar system", "☀️ Sistema solar", "☀️ Sonnensystem", "☀️ Sistema solare", "☀️ Sistema solar"],
  "✨ Étoiles voisines":["✨ Nearby stars", "✨ Estrellas vecinas", "✨ Nachbarsterne", "✨ Stelle vicine", "✨ Estrelas vizinhas"],
  "🌌 Voie lactée":["🌌 Milky Way", "🌌 Vía Láctea", "🌌 Milchstraße", "🌌 Via Lattea", "🌌 Via Láctea"],
  "🌀 Groupe local":["🌀 Local Group", "🌀 Grupo Local", "🌀 Lokale Gruppe", "🌀 Gruppo Locale", "🌀 Grupo Local"],
  "🕸️ Univers observable":["🕸️ Observable universe", "🕸️ Universo observable", "🕸️ Beobachtbares Universum", "🕸️ Universo osservabile", "🕸️ Universo observável"],
  "🪐 Univers":["🪐 Universe", "🪐 Universo", "🪐 Universum", "🪐 Universo", "🪐 Universo"],
  "Échelle : années-lumière":["Scale: light-years", "Escala: años luz", "Maßstab: Lichtjahre", "Scala: anni luce", "Escala: anos-luz"],
  "Échelle : milliers d’années-lumière":["Scale: thousands of light-years", "Escala: miles de años luz", "Maßstab: Tausende Lichtjahre", "Scala: migliaia di anni luce", "Escala: milhares de anos-luz"],
  "Échelle : millions d’années-lumière":["Scale: millions of light-years", "Escala: millones de años luz", "Maßstab: Millionen Lichtjahre", "Scala: milioni di anni luce", "Escala: milhões de anos-luz"],
  "Échelle : milliards d’années-lumière":["Scale: billions of light-years", "Escala: miles de millones de años luz", "Maßstab: Milliarden Lichtjahre", "Scala: miliardi di anni luce", "Escala: milhares de milhões de anos-luz"],
  "Rouge : chaud ou haute pression. Bleu : froid ou basse pression.":["Red: hot or high pressure. Blue: cold or low pressure.", "Rojo: caliente o alta presión. Azul: frío o baja presión.", "Rot: heiß oder Hochdruck. Blau: kalt oder Niederdruck.", "Rosso: caldo o alta pressione. Blu: freddo o bassa pressione.", "Vermelho: quente ou alta pressão. Azul: frio ou baixa pressão."],
  "La pièce sort de l’ensemble ; le reste devient transparent. Tourne autour, zoome, et coupe-la pour voir l’intérieur.":["The part comes out of the assembly; the rest becomes transparent. Turn around it, zoom, and cut it to see inside.", "La pieza sale del conjunto; el resto se vuelve transparente. Gira a su alrededor, haz zoom y córtala para ver el interior.", "Das Bauteil wird aus der Baugruppe herausgelöst; der Rest wird durchsichtig. Dreh es, zoome und schneide es auf, um hineinzusehen.", "Il componente esce dall’insieme; il resto diventa trasparente. Giraci intorno, fai zoom e sezionalo per vedere l’interno.", "A peça sai do conjunto; o resto fica transparente. Roda à volta, faz zoom e corta-a para ver o interior."],
  "Glisser pour tourner, molette ou pincer pour zoomer, clic droit (ou deux doigts) pour déplacer. Touche une structure ou un repère pour l’explication.":["Drag to rotate, scroll or pinch to zoom, right-click (or two fingers) to move. Tap a structure or a landmark for the explanation.", "Arrastra para girar, usa la rueda o pellizca para hacer zoom, clic derecho (o dos dedos) para desplazar. Toca una estructura o una referencia para ver la explicación.", "Ziehen zum Drehen, Mausrad oder Zwei-Finger-Geste zum Zoomen, Rechtsklick (oder zwei Finger) zum Verschieben. Tippe auf eine Struktur oder einen Orientierungspunkt für die Erklärung.", "Trascina per ruotare, rotellina o pizzica per lo zoom, clic destro (o due dita) per spostare. Tocca una struttura o un punto di riferimento per la spiegazione.", "Arrasta para rodar, roda do rato ou pinça para fazer zoom, clique direito (ou dois dedos) para mover. Toca numa estrutura ou num ponto de referência para a explicação."],
  "Par défaut, les distances sont resserrées pour tout voir. À l’échelle réelle, les planètes deviennent de minuscules points : l’espace est surtout du vide !":["By default, distances are squeezed so you can see everything. At real scale, the planets become tiny dots: space is mostly empty!", "Por defecto, las distancias se acortan para verlo todo. A escala real, los planetas se convierten en puntitos diminutos: ¡el espacio es sobre todo vacío!", "Standardmäßig sind die Entfernungen verkürzt, damit man alles sieht. Im echten Maßstab werden die Planeten zu winzigen Punkten: Der Weltraum ist vor allem leer!", "Per impostazione predefinita, le distanze sono ridotte per vedere tutto. In scala reale, i pianeti diventano puntini minuscoli: lo spazio è soprattutto vuoto!", "Por predefinição, as distâncias são encurtadas para se ver tudo. À escala real, os planetas tornam-se pontinhos minúsculos: o espaço é sobretudo vazio!"],
  "Maquettes génériques construites pour apprendre : ce ne sont pas des plans d’installation. Toute intervention réelle demande une formation et, en électricité, une habilitation.":["Generic models built for learning: they are not installation plans. Any real work requires training and, for electrical work, a certification.", "Maquetas genéricas construidas para aprender: no son planos de instalación. Cualquier intervención real requiere formación y, en electricidad, una habilitación.", "Allgemeine Lernmodelle: Das sind keine Installationspläne. Jeder echte Eingriff erfordert eine Ausbildung und bei Elektroarbeiten eine entsprechende Befähigung.", "Modellini generici costruiti per imparare: non sono schemi di installazione. Ogni intervento reale richiede una formazione e, per l’elettricità, un’abilitazione.", "Maquetas genéricas construídas para aprender: não são plantas de instalação. Qualquer intervenção real exige formação e, em eletricidade, uma habilitação."],
  "Modèles génériques construits pour apprendre : ce ne sont pas des plans réels.":["Generic models built for learning: they are not real plans.", "Modelos genéricos construidos para aprender: no son planos reales.", "Allgemeine Lernmodelle: Das sind keine echten Pläne.", "Modelli generici costruiti per imparare: non sono progetti reali.", "Modelos genéricos construídos para aprender: não são plantas reais."],
  "Des modèles 3D publiés par la NASA, des satellites et étages reconstitués par Space Radar, et des hélicoptères et avions de vinish.dev : tourne autour, zoome, et lis l’histoire de chaque engin.":["3D models published by NASA, satellites and stages rebuilt by Space Radar, and helicopters and planes from vinish.dev: turn around them, zoom, and read the story of each craft.", "Modelos 3D publicados por la NASA, satélites y etapas reconstruidos por Space Radar, y helicópteros y aviones de vinish.dev: gira a su alrededor, haz zoom y lee la historia de cada vehículo.", "Von der NASA veröffentlichte 3D-Modelle, von Space Radar nachgebaute Satelliten und Raketenstufen sowie Hubschrauber und Flugzeuge von vinish.dev: Dreh sie, zoome und lies die Geschichte jedes Fahrzeugs.", "Modelli 3D pubblicati dalla NASA, satelliti e stadi ricostruiti da Space Radar, ed elicotteri e aerei di vinish.dev: girali, fai zoom e leggi la storia di ogni veicolo.", "Modelos 3D publicados pela NASA, satélites e andares reconstruídos pelo Space Radar, e helicópteros e aviões do vinish.dev: roda à volta, faz zoom e lê a história de cada veículo."],
  "Cartes des planètes : Terre d’après Natural Earth II (domaine public, tuiles de CesiumJS) ; Mars, Jupiter, Saturne, Neptune et Pluton d’après NASA 3D Resources. La NASA ne soutient ni ne parraine cette application.":["Planet maps: Earth based on Natural Earth II (public domain, CesiumJS tiles); Mars, Jupiter, Saturn, Neptune and Pluto based on NASA 3D Resources. NASA does not endorse or sponsor this application.", "Mapas de los planetas: la Tierra según Natural Earth II (dominio público, teselas de CesiumJS); Marte, Júpiter, Saturno, Neptuno y Plutón según NASA 3D Resources. La NASA no respalda ni patrocina esta aplicación.", "Planetenkarten: Erde nach Natural Earth II (gemeinfrei, Kacheln von CesiumJS); Mars, Jupiter, Saturn, Neptun und Pluto nach NASA 3D Resources. Die NASA unterstützt oder sponsert diese Anwendung nicht.", "Mappe dei pianeti: la Terra da Natural Earth II (pubblico dominio, tasselli di CesiumJS); Marte, Giove, Saturno, Nettuno e Plutone da NASA 3D Resources. La NASA non sostiene né sponsorizza questa applicazione.", "Mapas dos planetas: a Terra segundo o Natural Earth II (domínio público, mosaicos do CesiumJS); Marte, Júpiter, Saturno, Neptuno e Plutão segundo o NASA 3D Resources. A NASA não apoia nem patrocina esta aplicação."],
  "Cartes des planètes : Soleil, Mercure, Terre (jour, relief, océans, nuages), Lune, Mars, Jupiter, Saturne et ses anneaux, Uranus, Neptune et carte du ciel d’après Solar System Scope (solarsystemscope.com/textures), licence CC BY 4.0 (creativecommons.org/licenses/by/4.0), anneaux redécoupés et ciel éclairci. Lumières des villes : NASA. Pluton et cartes de secours : NASA 3D Resources et Natural Earth II (domaine public). La NASA ne soutient ni ne parraine cette application.":["Planet maps: Sun, Mercury, Earth (day, relief, oceans, clouds), Moon, Mars, Jupiter, Saturn and its rings, Uranus, Neptune and sky map based on Solar System Scope (solarsystemscope.com/textures), CC BY 4.0 licence (creativecommons.org/licenses/by/4.0), rings re-cut and sky brightened. City lights: NASA. Pluto and fallback maps: NASA 3D Resources and Natural Earth II (public domain). NASA does not endorse or sponsor this application.", "Mapas de los planetas: Sol, Mercurio, Tierra (día, relieve, océanos, nubes), Luna, Marte, Júpiter, Saturno y sus anillos, Urano, Neptuno y mapa del cielo según Solar System Scope (solarsystemscope.com/textures), licencia CC BY 4.0 (creativecommons.org/licenses/by/4.0), anillos recortados y cielo aclarado. Luces de las ciudades: NASA. Plutón y mapas de respaldo: NASA 3D Resources y Natural Earth II (dominio público). La NASA no respalda ni patrocina esta aplicación.", "Planetenkarten: Sonne, Merkur, Erde (Tag, Relief, Ozeane, Wolken), Mond, Mars, Jupiter, Saturn und seine Ringe, Uranus, Neptun und Himmelskarte nach Solar System Scope (solarsystemscope.com/textures), Lizenz CC BY 4.0 (creativecommons.org/licenses/by/4.0), Ringe neu zugeschnitten und Himmel aufgehellt. Lichter der Städte: NASA. Pluto und Ersatzkarten: NASA 3D Resources und Natural Earth II (gemeinfrei). Die NASA unterstützt oder sponsert diese Anwendung nicht.", "Mappe dei pianeti: Sole, Mercurio, Terra (giorno, rilievo, oceani, nuvole), Luna, Marte, Giove, Saturno e i suoi anelli, Urano, Nettuno e mappa del cielo da Solar System Scope (solarsystemscope.com/textures), licenza CC BY 4.0 (creativecommons.org/licenses/by/4.0), anelli ritagliati e cielo schiarito. Luci delle città: NASA. Plutone e mappe di riserva: NASA 3D Resources e Natural Earth II (pubblico dominio). La NASA non sostiene né sponsorizza questa applicazione.", "Mapas dos planetas: Sol, Mercúrio, Terra (dia, relevo, oceanos, nuvens), Lua, Marte, Júpiter, Saturno e os seus anéis, Úrano, Neptuno e mapa do céu segundo o Solar System Scope (solarsystemscope.com/textures), licença CC BY 4.0 (creativecommons.org/licenses/by/4.0), anéis recortados e céu aclarado. Luzes das cidades: NASA. Plutão e mapas de recurso: NASA 3D Resources e Natural Earth II (domínio público). A NASA não apoia nem patrocina esta aplicação."],   // v15.53
  "Atlas réservé aux parties Médecine et Infirmier d’Ami des mots. Modèles :":["Atlas reserved for the Medicine and Nursing sections of Ami des mots. Models:", "Atlas reservado a las secciones de Medicina y Enfermería de Ami des mots. Modelos:", "Atlas nur für die Bereiche Medizin und Pflege von Ami des mots. Modelle:", "Atlante riservato alle sezioni Medicina e Infermieristica di Ami des mots. Modelli:", "Atlas reservado às secções de Medicina e Enfermagem do Ami des mots. Modelos:"],
  "(CC BY-SA 4.0), d’après BodyParts3D (DBCLS, CC BY-SA 2.1 JP), adaptés (structures regroupées, simplifiés). Licence des modèles :":["(CC BY-SA 4.0), based on BodyParts3D (DBCLS, CC BY-SA 2.1 JP), adapted (structures grouped, simplified). Licence of the models:", "(CC BY-SA 4.0), a partir de BodyParts3D (DBCLS, CC BY-SA 2.1 JP), adaptados (estructuras agrupadas, simplificados). Licencia de los modelos:", "(CC BY-SA 4.0), nach BodyParts3D (DBCLS, CC BY-SA 2.1 JP), angepasst (Strukturen zusammengefasst, vereinfacht). Lizenz der Modelle:", "(CC BY-SA 4.0), da BodyParts3D (DBCLS, CC BY-SA 2.1 JP), adattati (strutture raggruppate, semplificati). Licenza dei modelli:", "(CC BY-SA 4.0), a partir do BodyParts3D (DBCLS, CC BY-SA 2.1 JP), adaptados (estruturas agrupadas, simplificados). Licença dos modelos:"],
  "(texte et provenance :":["(text and origin:", "(texto y procedencia:", "(Text und Herkunft:", "(testo e provenienza:", "(texto e proveniência:"],
  ") ; elle s’applique aux modèles seulement, pas à l’application. Repères cliniques placés automatiquement et approximatifs. Démo pédagogique : ne remplace ni la formation, ni les protocoles, ni un professionnel de santé.":["); it applies to the models only, not to the application. Clinical landmarks are placed automatically and are approximate. Teaching demo: it does not replace training, protocols or a health professional.", "); se aplica solo a los modelos, no a la aplicación. Referencias clínicas colocadas automáticamente y aproximadas. Demostración didáctica: no sustituye la formación, los protocolos ni a un profesional sanitario.", "); sie gilt nur für die Modelle, nicht für die Anwendung. Klinische Orientierungspunkte werden automatisch gesetzt und sind ungefähr. Lerndemo: ersetzt weder Ausbildung noch Protokolle noch medizinisches Fachpersonal.", "); si applica solo ai modelli, non all’applicazione. Punti di riferimento clinici posizionati automaticamente e approssimativi. Demo didattica: non sostituisce né la formazione, né i protocolli, né un professionista sanitario.", "); aplica-se apenas aos modelos, não à aplicação. Pontos de referência clínicos colocados automaticamente e aproximados. Demonstração pedagógica: não substitui a formação, os protocolos nem um profissional de saúde."],
  // v15.49 : écran de secours et mode léger (js/secours-3d.js)
  "La 3D n’est pas disponible sur cet appareil":["3D is not available on this device", "El 3D no está disponible en este dispositivo", "3D ist auf diesem Gerät nicht verfügbar", "Il 3D non è disponibile su questo dispositivo", "O 3D não está disponível neste dispositivo"],
  "Ce navigateur ou ce téléphone ne sait pas afficher la 3D (WebGL). La version simple contient les mêmes fiches, en texte.":["This browser or phone can’t display 3D (WebGL). The simple version has the same information sheets, as text.", "Este navegador o este teléfono no puede mostrar el 3D (WebGL). La versión sencilla contiene las mismas fichas, en texto.", "Dieser Browser oder dieses Handy kann kein 3D anzeigen (WebGL). Die einfache Version enthält dieselben Steckbriefe als Text.", "Questo browser o questo telefono non sa mostrare il 3D (WebGL). La versione semplice contiene le stesse schede, in testo.", "Este navegador ou este telemóvel não consegue mostrar o 3D (WebGL). A versão simples contém as mesmas fichas, em texto."],
  "La 3D n’a pas pu démarrer":["3D couldn’t start", "El 3D no ha podido arrancar", "3D konnte nicht starten", "Il 3D non è riuscito a partire", "O 3D não conseguiu arrancar"],
  "Un problème est survenu pendant le chargement. Réessaie en mode léger, ou lis la version simple.":["Something went wrong while loading. Try again in light mode, or read the simple version.", "Ha habido un problema durante la carga. Vuelve a intentarlo en modo ligero o lee la versión sencilla.", "Beim Laden ist ein Problem aufgetreten. Versuch es im leichten Modus noch einmal oder lies die einfache Version.", "Si è verificato un problema durante il caricamento. Riprova in modalità leggera o leggi la versione semplice.", "Ocorreu um problema durante o carregamento. Tenta de novo no modo leve ou lê a versão simples."],
  "La 3D s’est arrêtée":["3D has stopped", "El 3D se ha detenido", "3D wurde angehalten", "Il 3D si è fermato", "O 3D parou"],
  "Le téléphone a probablement manqué de mémoire. Le mode léger réduit la définition et les effets pour que ça tienne.":["The phone probably ran out of memory. Light mode lowers the resolution and effects so that it keeps running.", "Probablemente el teléfono se ha quedado sin memoria. El modo ligero reduce la definición y los efectos para que aguante.", "Dem Handy ist wahrscheinlich der Speicher ausgegangen. Der leichte Modus verringert Auflösung und Effekte, damit es durchhält.", "Probabilmente il telefono ha esaurito la memoria. La modalità leggera riduce la definizione e gli effetti perché regga.", "O telemóvel provavelmente ficou sem memória. O modo leve reduz a definição e os efeitos para aguentar."],
  "🔁 Réessayer en mode léger":["🔁 Try again in light mode", "🔁 Reintentar en modo ligero", "🔁 Im leichten Modus neu versuchen", "🔁 Riprova in modalità leggera", "🔁 Tentar de novo no modo leve"],
  "📖 Version simple":["📖 Simple version", "📖 Versión sencilla", "📖 Einfache Version", "📖 Versione semplice", "📖 Versão simples"],
  "Le chargement prend plus de temps que prévu…":["Loading is taking longer than expected…", "La carga tarda más de lo previsto…", "Das Laden dauert länger als erwartet…", "Il caricamento richiede più tempo del previsto…", "O carregamento está a demorar mais do que o previsto…"],
  "Continuer à attendre":["Keep waiting", "Seguir esperando", "Weiter warten", "Continua ad aspettare", "Continuar à espera"],
  "🪶 Mode léger":["🪶 Light mode", "🪶 Modo ligero", "🪶 Leichter Modus", "🪶 Modalità leggera", "🪶 Modo leve"],
  "Revenir à la qualité normale":["Back to normal quality", "Volver a la calidad normal", "Zurück zur normalen Qualität", "Torna alla qualità normale", "Voltar à qualidade normal"],
  "Système solaire":["Solar system", "Sistema solar", "Sonnensystem", "Sistema solare", "Sistema solar"],
  "Lunes":["Moons", "Lunas", "Monde", "Lune", "Luas"],
  "Galaxies voisines":["Neighbouring galaxies", "Galaxias vecinas", "Nachbargalaxien", "Galassie vicine", "Galáxias vizinhas"],
  "Voie lactée":["Milky Way", "Vía Láctea", "Milchstraße", "Via Lattea", "Via Láctea"],
  "Contenus pédagogiques : ils ne remplacent ni la formation ni un avis médical.":["Educational content: it does not replace training or medical advice.", "Contenido pedagógico: no sustituye ni la formación ni la opinión médica.", "Lehrinhalte: Sie ersetzen weder die Ausbildung noch ärztlichen Rat.", "Contenuti didattici: non sostituiscono né la formazione né un parere medico.", "Conteúdos pedagógicos: não substituem nem a formação nem um parecer médico."],
  "La version simple de cet espace n’existe pas encore. Les autres espaces 3D et le reste d’Ami des mots restent disponibles.":["There is no simple version of this space yet. The other 3D spaces and the rest of Ami des mots are still available.", "Todavía no existe la versión sencilla de este espacio. Los demás espacios 3D y el resto de Ami des mots siguen disponibles.", "Für diesen Bereich gibt es noch keine einfache Version. Die anderen 3D-Bereiche und der Rest von Ami des mots bleiben verfügbar.", "La versione semplice di questo spazio non esiste ancora. Gli altri spazi 3D e il resto di Ami des mots restano disponibili.", "A versão simples deste espaço ainda não existe. Os outros espaços 3D e o resto do Ami des mots continuam disponíveis."]
  };
  const PREFIXES = {
  "👉 Touche : ":["👉 Tap: ", "👉 Toca: ", "👉 Tippe auf: ", "👉 Tocca: ", "👉 Toca em: "],
  "Touche : ":["Tap: ", "Toca: ", "Tippe auf: ", "Tocca: ", "Toca em: "],
  "Score : ":["Score: ", "Puntuación: ", "Punkte: ", "Punteggio: ", "Pontuação: "]
  };
  window.TRAD_3D = T;
  function tr(s){
    const k = String(s).trim();
    if(!k) return null;
    if(T[k]) return s.replace(k, T[k][r]);
    const TD = window.TRAD3D_DONNEES;
    if(TD && Object.prototype.hasOwnProperty.call(TD, k)) return s.replace(k, TD[k]);
    for(const p in PREFIXES){ if(k.startsWith(p)) return s.replace(p, PREFIXES[p][r]); }
    return null;
  }
  window.T3D = fr => { const v = tr(fr); return v == null ? fr : v; };
  // v15.42 : traduit sur place les textes d'un objet de données (sauf les clés techniques) ; garde le nom français dans nomFr.
  window.TRADUIRE_3D = (o, exclure) => {
    const EX = new Set(exclure || []);
    (function marcher(x){
      if(Array.isArray(x)){ for(let i = 0; i < x.length; i++){ if(typeof x[i] === 'string'){ const v = tr(x[i]); if(v != null) x[i] = v; } else marcher(x[i]); } }
      else if(x && typeof x === 'object') for(const c of Object.keys(x)){
        if(EX.has(c)) continue;
        if(typeof x[c] === 'string'){ const v = tr(x[c]); if(v != null){ if(c === 'nom' && !('nomFr' in x)) x.nomFr = x[c]; x[c] = v; } }
        else marcher(x[c]);
      }
    })(o);
    return o;
  };
  const ATTRS = ['title', 'aria-label', 'placeholder'];
  function traduire(n){
    if(n.nodeType === 3){ const v = tr(n.nodeValue); if(v != null && v !== n.nodeValue) n.nodeValue = v; return; }
    if(n.nodeType !== 1 || n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return;
    for(const a of ATTRS){ const x = n.getAttribute(a); if(x){ const v = tr(x); if(v != null && v !== x) n.setAttribute(a, v); } }
    for(const c of n.childNodes) traduire(c);
  }
  function tout(){
    document.documentElement.lang = l;
    const t = tr(document.title); if(t != null) document.title = t;
    traduire(document.body);
    new MutationObserver(ms => { for(const m of ms){
      if(m.type === 'characterData') traduire(m.target);
      else if(m.type === 'attributes') traduire(m.target);
      else m.addedNodes.forEach(traduire);
    } }).observe(document.body, { subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:ATTRS });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tout); else tout();
})();
