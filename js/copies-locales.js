// Ami des mots — v12.3 : COPIES AUTOMATIQUES SUR L'APPAREIL. La progression et la sauvegarde restent sur le téléphone
// ou l'ordinateur de la personne : rien ne part sur un serveur. Une fois par jour, une copie de la progression est rangée
// dans la base locale du navigateur (IndexedDB), à côté de localStorage ; les 3 dernières sont gardées. Si un jour la
// progression est abîmée ou effacée par erreur, on peut revenir à la copie d'hier depuis « Réglages ».
// La restauration passe par les mêmes contrôles stricts qu'un fichier de sauvegarde.
(function(){
  'use strict';
  const NOM = 'amidesmots-copies', MAGASIN = 'copies', GARDER = 3;
  const dispo = () => { try{ return typeof indexedDB !== 'undefined' && !!indexedDB; }catch(e){ return false; } };
  let ouverte = null;
  function ouvrir(){
    if(!dispo()) return Promise.reject(new Error('indisponible'));
    if(ouverte) return ouverte;
    ouverte = new Promise((ok, ko) => {
      try{
        const r = indexedDB.open(NOM, 1);
        r.onupgradeneeded = () => { if(!r.result.objectStoreNames.contains(MAGASIN)) r.result.createObjectStore(MAGASIN, { keyPath:'jour' }); };
        r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); r.onblocked = () => ko(new Error('bloque'));
      }catch(e){ ko(e); }
    }).catch(e => { ouverte = null; throw e; });
    return ouverte;
  }
  const req = (r) => new Promise((ok, ko) => { r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
  async function liste(){
    try{ const db = await ouvrir(); const tout = await req(db.transaction(MAGASIN).objectStore(MAGASIN).getAll());
      return tout.map(x => ({ jour:x.jour, heure:x.heure, taille:(x.texte || '').length })).sort((a, b) => b.jour.localeCompare(a.jour)); }catch(e){ return []; }
  }
  async function lire(jour){
    try{ const db = await ouvrir(); const x = await req(db.transaction(MAGASIN).objectStore(MAGASIN).get(jour)); return x ? x.texte : null; }catch(e){ return null; }
  }
  // Une copie par jour au plus ; on remplace celle du jour si elle existe déjà (force), puis on ne garde que les 3 dernières.
  async function faire(jour, texte, force){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(jour) || typeof texte !== 'string' || texte.length > 4e6) return false;
    try{
      const db = await ouvrir();
      const deja = await req(db.transaction(MAGASIN).objectStore(MAGASIN).get(jour));
      if(deja && !force) return false;
      const tr = db.transaction(MAGASIN, 'readwrite'), st = tr.objectStore(MAGASIN);
      st.put({ jour, heure:new Date().toTimeString().slice(0, 5), texte });
      const cles = (await req(st.getAllKeys())).sort();
      for(const k of cles.slice(0, Math.max(0, cles.length - GARDER))) st.delete(k);
      await new Promise((ok, ko) => { tr.oncomplete = ok; tr.onerror = () => ko(tr.error); tr.onabort = () => ko(tr.error); });
      return true;
    }catch(e){ return false; }
  }
  async function vider(){ try{ const db = await ouvrir(); const tr = db.transaction(MAGASIN, 'readwrite'); tr.objectStore(MAGASIN).clear(); return true; }catch(e){ return false; } }
  window.AMI_COPIES = { dispo, liste, lire, faire, vider, GARDER };

  // Textes (clé = français ; valeurs = en, es, de, it, pt).
  const T = {
    'Tout reste sur cet appareil : rien n’est envoyé sur internet.':['Everything stays on this device: nothing is sent over the internet.', 'Todo se queda en este dispositivo: no se envía nada por internet.', 'Alles bleibt auf diesem Gerät: Nichts wird über das Internet gesendet.', 'Tutto resta su questo dispositivo: niente viene inviato su internet.', 'Tudo fica neste aparelho: nada é enviado pela internet.'],
    'Dernier fichier de sauvegarde : {0}':['Last backup file: {0}', 'Último archivo de copia: {0}', 'Letzte Sicherungsdatei: {0}', 'Ultimo file di backup: {0}', 'Último ficheiro de cópia: {0}'],
    'Pas encore de fichier de sauvegarde : pense à en garder un.':['No backup file yet: remember to keep one.', 'Todavía no hay archivo de copia: acuérdate de guardar uno.', 'Noch keine Sicherungsdatei: Denk daran, eine aufzubewahren.', 'Ancora nessun file di backup: ricordati di conservarne uno.', 'Ainda não há ficheiro de cópia: lembra-te de guardar um.'],
    'Ton dernier fichier date de plus de 30 jours : un nouveau serait utile.':['Your last file is more than 30 days old: a new one would help.', 'Tu último archivo tiene más de 30 días: convendría uno nuevo.', 'Deine letzte Datei ist älter als 30 Tage: Eine neue wäre nützlich.', 'Il tuo ultimo file ha più di 30 giorni: uno nuovo sarebbe utile.', 'O teu último ficheiro tem mais de 30 dias: um novo seria útil.'],
    'Copies automatiques':['Automatic copies', 'Copias automáticas', 'Automatische Kopien', 'Copie automatiche', 'Cópias automáticas'],
    'Chaque jour, une copie est rangée sur cet appareil (les 3 dernières sont gardées). Elle aide si la progression est effacée par erreur ; elle ne remplace pas le fichier, qui protège aussi d’un téléphone perdu.':['Every day a copy is kept on this device (the last 3 are kept). It helps if progress is deleted by mistake; it does not replace the file, which also protects you if the phone is lost.', 'Cada día se guarda una copia en este dispositivo (se conservan las 3 últimas). Ayuda si el progreso se borra por error; no sustituye al archivo, que también protege si se pierde el teléfono.', 'Jeden Tag wird eine Kopie auf diesem Gerät abgelegt (die letzten 3 bleiben). Sie hilft, wenn der Fortschritt versehentlich gelöscht wird; sie ersetzt die Datei nicht, die auch bei einem verlorenen Handy schützt.', 'Ogni giorno una copia viene conservata su questo dispositivo (si tengono le ultime 3). Aiuta se i progressi vengono cancellati per errore; non sostituisce il file, che protegge anche se il telefono va perso.', 'Todos os dias é guardada uma cópia neste aparelho (as 3 últimas ficam). Ajuda se o progresso for apagado por engano; não substitui o ficheiro, que também protege se o telemóvel se perder.'],
    'Pas encore de copie automatique sur cet appareil.':['No automatic copy on this device yet.', 'Todavía no hay copia automática en este dispositivo.', 'Noch keine automatische Kopie auf diesem Gerät.', 'Ancora nessuna copia automatica su questo dispositivo.', 'Ainda não há cópia automática neste aparelho.'],
    'Revenir à la copie du {0}':['Go back to the copy of {0}', 'Volver a la copia del {0}', 'Zur Kopie vom {0} zurück', 'Tornare alla copia del {0}', 'Voltar à cópia de {0}'],
    'Sûr ? La progression actuelle sera remplacée. Appuie encore':['Sure? Current progress will be replaced. Tap again', '¿Seguro? El progreso actual se sustituirá. Pulsa otra vez', 'Sicher? Der aktuelle Fortschritt wird ersetzt. Noch einmal tippen', 'Sicuro? I progressi attuali saranno sostituiti. Tocca di nuovo', 'Tens a certeza? O progresso atual será substituído. Toca outra vez'],
    'Cette copie n’a pas pu être lue.':['This copy could not be read.', 'No se ha podido leer esta copia.', 'Diese Kopie konnte nicht gelesen werden.', 'Non è stato possibile leggere questa copia.', 'Não foi possível ler esta cópia.']
  };
  window.TRAD_ECRANS = window.TRAD_ECRANS || {};
  for(const [k, v] of Object.entries(T)) if(!window.TRAD_ECRANS[k]) window.TRAD_ECRANS[k] = v;
})();
