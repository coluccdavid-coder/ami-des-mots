// Ami des mots — v11.9 : mots de passe sur l'appareil (Espace parents, profils).
// Le mot de passe n'est jamais gardé : seulement une empreinte PBKDF2-SHA-256 (sel aléatoire, 150 000 tours).
// Ces verrous protègent la famille (un enfant n'ouvre pas l'Espace parents ni le profil d'un frère) ;
// ils n'ouvrent jamais Plus : Plus reste un certificat signé par le serveur.
(function(){
  'use strict';
  const ITER = 150000, ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const hex = b => Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, '0')).join('');
  const deHex = h => new Uint8Array((String(h).match(/../g) || []).map(x => parseInt(x, 16)));
  const sub = () => (window.crypto && window.crypto.subtle) || null;
  async function empreinte(mdp, selHex, iter){
    const s = sub(); if(!s) throw new Error('crypto');
    const sel = selHex ? deHex(selHex) : window.crypto.getRandomValues(new Uint8Array(16)), it = iter || ITER;
    const cle = await s.importKey('raw', new TextEncoder().encode(String(mdp).normalize('NFC')), 'PBKDF2', false, ['deriveBits']);
    const bits = await s.deriveBits({ name:'PBKDF2', hash:'SHA-256', salt:sel, iterations:it }, cle, 256);
    return { sel:hex(sel), h:hex(bits), it };
  }
  async function verifier(mdp, rec){
    if(!rec || typeof rec.h !== 'string' || typeof rec.sel !== 'string' || !mdp) return false;
    const it = Math.max(10000, Math.min(2000000, Number(rec.it) || ITER));
    const e = await empreinte(mdp, rec.sel, it);
    if(e.h.length !== rec.h.length) return false;
    let diff = 0; for(let i = 0; i < e.h.length; i++) diff |= e.h.charCodeAt(i) ^ rec.h.charCodeAt(i);
    return diff === 0;
  }
  // Code de secours : 12 caractères sans 0/O ni 1/I, affiché une seule fois.
  function codeSecours(){
    const r = window.crypto.getRandomValues(new Uint8Array(12));
    const c = Array.from(r, x => ALPHA[x % ALPHA.length]).join('');
    return c.slice(0, 4) + '-' + c.slice(4, 8) + '-' + c.slice(8);
  }
  const normaliserCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const valide = (mdp, min) => typeof mdp === 'string' && mdp.length >= (min || 8) && mdp.length <= 200;
  window.AMI_VERROU = { ITER, empreinte, verifier, codeSecours, normaliserCode, valide, dispo:() => !!sub() };

  // Traductions des écrans de mots de passe (clé = français ; valeurs = en, es, de, it, pt).
  const T = {
    "Espace parents":["Parents’ area","Espacio de padres","Elternbereich","Spazio genitori","Espaço dos pais"],
    "Mot de passe parent":["Parent password","Contraseña de padres","Eltern-Passwort","Password dei genitori","Palavra-passe dos pais"],
    "Mot de passe":["Password","Contraseña","Passwort","Password","Palavra-passe"],
    "Confirmer le mot de passe":["Confirm the password","Confirmar la contraseña","Passwort bestätigen","Conferma la password","Confirmar a palavra-passe"],
    "Entrer":["Enter","Entrar","Eintreten","Entra","Entrar"],
    "Créer le mot de passe":["Create the password","Crear la contraseña","Passwort erstellen","Crea la password","Criar a palavra-passe"],
    "À faire par un adulte : ce mot de passe ouvre l’Espace parents et permet de débloquer un profil protégé. 8 caractères au moins.":["For an adult: this password opens the parents’ area and can unlock a protected profile. At least 8 characters.","Para un adulto: esta contraseña abre el espacio de padres y permite desbloquear un perfil protegido. Al menos 8 caracteres.","Für Erwachsene: Dieses Passwort öffnet den Elternbereich und kann ein geschütztes Profil entsperren. Mindestens 8 Zeichen.","Per un adulto: questa password apre lo spazio genitori e permette di sbloccare un profilo protetto. Almeno 8 caratteri.","Para um adulto: esta palavra-passe abre o espaço dos pais e permite desbloquear um perfil protegido. Pelo menos 8 caracteres."],
    "Le mot de passe doit faire 8 caractères au moins.":["The password must be at least 8 characters long.","La contraseña debe tener al menos 8 caracteres.","Das Passwort muss mindestens 8 Zeichen haben.","La password deve avere almeno 8 caratteri.","A palavra-passe deve ter pelo menos 8 caracteres."],
    "Les deux mots de passe ne sont pas identiques.":["The two passwords do not match.","Las dos contraseñas no coinciden.","Die beiden Passwörter stimmen nicht überein.","Le due password non coincidono.","As duas palavras-passe não coincidem."],
    "Ce n’est pas le bon mot de passe.":["That is not the right password.","No es la contraseña correcta.","Das ist nicht das richtige Passwort.","Non è la password giusta.","Não é a palavra-passe certa."],
    "Trop d’essais : attendez 30 secondes.":["Too many attempts: wait 30 seconds.","Demasiados intentos: espera 30 segundos.","Zu viele Versuche: Warte 30 Sekunden.","Troppi tentativi: aspetta 30 secondi.","Demasiadas tentativas: espera 30 segundos."],
    "Mot de passe oublié ?":["Forgot the password?","¿Olvidaste la contraseña?","Passwort vergessen?","Password dimenticata?","Esqueceu a palavra-passe?"],
    "Code de secours":["Recovery code","Código de recuperación","Wiederherstellungscode","Codice di recupero","Código de recuperação"],
    "Valider le code":["Check the code","Validar el código","Code prüfen","Verifica il codice","Validar o código"],
    "Ce code de secours ne correspond pas.":["This recovery code does not match.","Este código de recuperación no coincide.","Dieser Wiederherstellungscode stimmt nicht.","Questo codice di recupero non corrisponde.","Este código de recuperação não corresponde."],
    "Notez ce code de secours et gardez-le hors de portée des enfants. Il ne s’affichera plus : il sert à choisir un nouveau mot de passe si vous l’oubliez.":["Write down this recovery code and keep it out of children’s reach. It will not be shown again: it lets you choose a new password if you forget it.","Apunte este código de recuperación y guárdelo fuera del alcance de los niños. No volverá a mostrarse: sirve para elegir una nueva contraseña si la olvida.","Notieren Sie diesen Wiederherstellungscode und bewahren Sie ihn außerhalb der Reichweite von Kindern auf. Er wird nicht mehr angezeigt: Mit ihm wählen Sie ein neues Passwort, falls Sie es vergessen.","Annotate questo codice di recupero e tenetelo fuori dalla portata dei bambini. Non verrà più mostrato: serve a scegliere una nuova password se la dimenticate.","Anote este código de recuperação e guarde-o fora do alcance das crianças. Não voltará a aparecer: serve para escolher uma nova palavra-passe se a esquecer."],
    "J’ai noté le code":["I have written the code down","He apuntado el código","Ich habe den Code notiert","Ho annotato il codice","Anotei o código"],
    "Sans ce code, un mot de passe oublié ne se récupère pas : il faudrait effacer les données du jeu sur cet appareil.":["Without this code, a forgotten password cannot be recovered: the game data on this device would have to be erased.","Sin este código, una contraseña olvidada no se recupera: habría que borrar los datos del juego en este dispositivo.","Ohne diesen Code lässt sich ein vergessenes Passwort nicht wiederherstellen: Man müsste die Spieldaten auf diesem Gerät löschen.","Senza questo codice, una password dimenticata non si recupera: bisognerebbe cancellare i dati del gioco su questo dispositivo.","Sem este código, uma palavra-passe esquecida não se recupera: seria preciso apagar os dados do jogo neste dispositivo."],
    "🔐 Mot de passe et sécurité":["🔐 Password and security","🔐 Contraseña y seguridad","🔐 Passwort und Sicherheit","🔐 Password e sicurezza","🔐 Palavra-passe e segurança"],
    "Changer le mot de passe parent":["Change the parent password","Cambiar la contraseña de padres","Eltern-Passwort ändern","Cambia la password dei genitori","Mudar a palavra-passe dos pais"],
    "Nouveau code de secours":["New recovery code","Nuevo código de recuperación","Neuer Wiederherstellungscode","Nuovo codice di recupero","Novo código de recuperação"],
    "Fermer l’Espace parents":["Close the parents’ area","Cerrar el espacio de padres","Elternbereich schließen","Chiudi lo spazio genitori","Fechar o espaço dos pais"],
    "L’Espace parents se referme tout seul après 15 minutes.":["The parents’ area closes by itself after 15 minutes.","El espacio de padres se cierra solo después de 15 minutos.","Der Elternbereich schließt sich nach 15 Minuten von selbst.","Lo spazio genitori si chiude da solo dopo 15 minuti.","O espaço dos pais fecha-se sozinho ao fim de 15 minutos."],
    "🔒 Profil protégé":["🔒 Protected profile","🔒 Perfil protegido","🔒 Geschütztes Profil","🔒 Profilo protetto","🔒 Perfil protegido"],
    "Tape le mot de passe de ce profil (ou le mot de passe parent).":["Type this profile’s password (or the parent password).","Escribe la contraseña de este perfil (o la contraseña de padres).","Gib das Passwort dieses Profils ein (oder das Eltern-Passwort).","Scrivi la password di questo profilo (o la password dei genitori).","Escreve a palavra-passe deste perfil (ou a palavra-passe dos pais)."],
    "Changer de joueur":["Switch player","Cambiar de jugador","Spieler wechseln","Cambia giocatore","Mudar de jogador"],
    "Mot de passe du profil (facultatif, 4 caractères au moins)":["Profile password (optional, at least 4 characters)","Contraseña del perfil (opcional, al menos 4 caracteres)","Profil-Passwort (freiwillig, mindestens 4 Zeichen)","Password del profilo (facoltativa, almeno 4 caratteri)","Palavra-passe do perfil (opcional, pelo menos 4 caracteres)"],
    "Retirer le mot de passe du profil":["Remove the profile password","Quitar la contraseña del perfil","Profil-Passwort entfernen","Togli la password del profilo","Retirar a palavra-passe do perfil"],
    "Le mot de passe du profil doit faire 4 caractères au moins.":["The profile password must be at least 4 characters long.","La contraseña del perfil debe tener al menos 4 caracteres.","Das Profil-Passwort muss mindestens 4 Zeichen haben.","La password del profilo deve avere almeno 4 caratteri.","A palavra-passe do perfil deve ter pelo menos 4 caracteres."],
    "Ce navigateur ne sait pas protéger un mot de passe. Mettez-le à jour.":["This browser cannot protect a password. Please update it.","Este navegador no sabe proteger una contraseña. Actualícelo.","Dieser Browser kann kein Passwort schützen. Bitte aktualisieren.","Questo browser non sa proteggere una password. Aggiornatelo.","Este navegador não consegue proteger uma palavra-passe. Atualize-o."],
    "⏳ Vérification…":["⏳ Checking…","⏳ Comprobando…","⏳ Wird geprüft…","⏳ Verifica…","⏳ A verificar…"],
    "Crée ton profil":["Create your profile","Crea tu perfil","Erstelle dein Profil","Crea il tuo profilo","Cria o teu perfil"],
    "Écris ton prénom (ou un surnom) : ta progression sera rangée dans ton profil, sur cet appareil.":["Write your first name (or a nickname): your progress will be kept in your profile, on this device.","Escribe tu nombre (o un apodo): tu progreso se guardará en tu perfil, en este dispositivo.","Schreib deinen Vornamen (oder einen Spitznamen): Dein Fortschritt wird in deinem Profil auf diesem Gerät gespeichert.","Scrivi il tuo nome (o un soprannome): i tuoi progressi saranno salvati nel tuo profilo, su questo dispositivo.","Escreve o teu nome (ou uma alcunha): o teu progresso fica guardado no teu perfil, neste dispositivo."],
    "Écris ton prénom pour continuer.":["Write your first name to continue.","Escribe tu nombre para continuar.","Schreib deinen Vornamen, um weiterzumachen.","Scrivi il tuo nome per continuare.","Escreve o teu nome para continuar."]
  };
  if(window.TRAD_ECRANS) Object.assign(window.TRAD_ECRANS, T);
})();
