// Ami des mots — v14.06 : FRANÇAIS DE CE — pronoms personnels et « m devant m, b, p », à l’infini (suite de js/mat-francais-ce-gen*.js).
// Consignes, vannes et explications en français, en anglais et en espagnol (les mots français restent entre « »).
(function(){
  'use strict';
  const GC = window.AMI_GEN_CE; if(!GC) return;
  const LG = ['fr', 'en', 'es', 'de', 'it', 'pt'], ix = l => Math.max(0, LG.indexOf(l)), L3 = l => LG[ix(l)];
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const melange = (r, l) => { const a = l.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const G = s => '« ' + s + ' »', rem = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k]);
  function Qg(l, enonce, bon, faux, regle){
    const vus = new Set([bon]), f = []; for(const [en, vanne] of faux){ if(!en || vus.has(en)) continue; vus.add(en); f.push({ en, vanne }); if(f.length === 3) break; }
    return { enonce, bon, faux:f, regle, lang:l };
  }
  // ═════════ 1. Les pronoms personnels ═════════
  const GARCONS = ['Tom', 'Hugo', 'mon frère', 'le facteur', 'le chien', 'Papi', 'ton cousin'], FILLES = ['Léa', 'Inès', 'ma sœur', 'la maîtresse', 'la chatte', 'Mamie', 'ta cousine'];
  // Verbe au présent pour chaque pronom (l’accord confirme le pronom)
  const VB = [['joue', 'joues', 'joue', 'jouons', 'jouez', 'jouent', 'dans le jardin'], ['chante', 'chantes', 'chante', 'chantons', 'chantez', 'chantent', 'une chanson'], ['regarde', 'regardes', 'regarde', 'regardons', 'regardez', 'regardent', 'les oiseaux'], ['dessine', 'dessines', 'dessine', 'dessinons', 'dessinez', 'dessinent', 'un bateau']];
  const PRONOMS = ['je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils', 'elles'], PERS = { je:0, tu:1, il:2, elle:2, nous:3, vous:4, ils:5, elles:5 };
  const PX = {
    q:['Par quel pronom peut-on remplacer les mots entre crochets ? « [{g}] {v} {c}. »', 'Which pronoun can replace the words in brackets? « [{g}] {v} {c}. »', '¿Qué pronombre puede sustituir a las palabras entre corchetes? « [{g}] {v} {c}. »', 'Welches Pronomen kann Wörter in Klammern ersetzen? « [{g}] {v} {c}. »', 'Quale pronome può sostituire le parole tra parentesi quadre? « [{g}] {v} {c}. »', 'Que pronome pode substituir as palavras entre parênteses retos? « [{g}] {v} {c}. »'],
    v:['{x} ne va pas : {r} 👥', '{x} does not fit: {r} 👥', '{x} no encaja: {r} 👥', '{x} passt nicht: {r} 👥', '{x} non va bene: {r} 👥', '{x} não serve: {r} 👥'],
    r:{ il:['un garçon, un homme ou un nom masculin singulier se remplace par « il ».', 'a boy, a man or a masculine singular noun is replaced by « il ».', 'un niño, un hombre o un sustantivo masculino singular se sustituye por « il ».', 'einen Jungen, einen Mann oder ein männliches Nomen im Singular ersetzt man durch « il ».', 'un bambino, un uomo o un nome maschile singolare si sostituisce con « il ».', 'um menino, um homem ou um nome masculino singular substitui-se por « il ».'],
      elle:['une fille, une femme ou un nom féminin singulier se remplace par « elle ».', 'a girl, a woman or a feminine singular noun is replaced by « elle ».', 'una niña, una mujer o un sustantivo femenino singular se sustituye por « elle ».', 'ein Mädchen, eine Frau oder ein weibliches Nomen im Singular ersetzt man durch « elle ».', 'una bambina, una donna o un nome femminile singolare si sostituisce con « elle ».', 'uma menina, uma mulher ou um nome feminino singular substitui-se por « elle ».'],
      ils:['plusieurs personnes avec au moins un garçon se remplacent par « ils ».', 'several people including at least one boy are replaced by « ils ».', 'varias personas con al menos un niño se sustituyen por « ils ».', 'mehrere Personen mit mindestens einem Jungen ersetzt man durch « ils ».', 'più persone con almeno un maschio si sostituiscono con « ils ».', 'várias pessoas com pelo menos um rapaz substituem-se por « ils ».'],
      elles:['plusieurs filles ou femmes, sans aucun garçon, se remplacent par « elles ».', 'several girls or women, with no boy, are replaced by « elles ».', 'varias niñas o mujeres, sin ningún niño, se sustituyen por « elles ».', 'mehrere Mädchen oder Frauen, ohne Jungen, ersetzt man durch « elles ».', 'più bambine o donne, senza nessun maschio, si sostituiscono con « elles ».', 'várias meninas ou mulheres, sem nenhum rapaz, substituem-se por « elles ».'],
      nous:['quand « moi » fait partie du groupe (« Léa et moi »), on dit « nous ».', 'when « moi » (me) is in the group (« Léa et moi »), use « nous ».', 'cuando « moi » (yo) forma parte del grupo (« Léa et moi »), se dice « nous ».', 'wenn « moi » (ich) zur Gruppe gehört (« Léa et moi »), sagt man « nous ».', 'quando « moi » (io) fa parte del gruppo (« Léa et moi »), si dice « nous ».', 'quando « moi » (eu) faz parte do grupo (« Léa et moi »), diz-se « nous ».'],
      vous:['quand « toi » fait partie du groupe, sans « moi » (« Tom et toi »), on dit « vous ».', 'when « toi » (you) is in the group, without « moi » (« Tom et toi »), use « vous ».', 'cuando « toi » (tú) forma parte del grupo, sin « moi » (« Tom et toi »), se dice « vous ».', 'wenn « toi » (du) zur Gruppe gehört, ohne « moi » (« Tom et toi »), sagt man « vous ».', 'quando « toi » (tu) fa parte del gruppo, senza « moi » (« Tom et toi »), si dice « vous ».', 'quando « toi » (tu) faz parte do grupo, sem « moi » (« Tom et toi »), diz-se « vous ».'] }
  };
  function genPronoms(r, niveau, lang){
    const l = L3(lang), k = ix(l), x = r(); let g, bon;
    if(x < .2){ g = pick(r, GARCONS); bon = 'il'; } else if(x < .4){ g = pick(r, FILLES); bon = 'elle'; }
    else if(x < .58){ g = pick(r, GARCONS) + ' et ' + pick(r, FILLES); bon = 'ils'; } else if(x < .7){ const [a, b] = melange(r, FILLES); g = a + ' et ' + b; bon = 'elles'; }
    else if(x < .85){ g = pick(r, GARCONS.concat(FILLES)) + ' et moi'; bon = 'nous'; } else { g = pick(r, GARCONS.concat(FILLES)) + ' et toi'; bon = 'vous'; }
    g = g.charAt(0).toUpperCase() + g.slice(1); const vb = pick(r, VB), R = PX.r[bon][k];
    const faux = melange(r, PRONOMS.filter(p => p !== bon && p !== 'je' && p !== 'tu')).slice(0, 3).map(p => [G(p), rem(PX.v[k], { x:G(p), r:R })]);
    return Qg(l, rem(PX.q[k], { g, v:vb[PERS[bon]], c:vb[6] }), G(bon), faux, R);
  }
  // ═════════ 2. m devant m, b, p ═════════  [mot avec un trou, bonne lettre]
  const MB = [['une la…pe', 'm'], ['une ja…be', 'm'], ['un ta…bour', 'm'], ['un po…pier', 'm'], ['un ti…bre', 'm'], ['une o…bre', 'm'], ['un no…bre', 'm'], ['le te…ps', 'm'], ['une cha…bre', 'm'], ['un ca…ping', 'm'], ['co…bien', 'm'], ['i…possible', 'm'], ['une tro…pette', 'm'], ['un e…ballage', 'm'],
    ['une te…te', 'n'], ['un ve…tre', 'n'], ['cha…ter', 'n'], ['mo…ter', 'n'], ['une pe…te', 'n'], ['un do…jon', 'n'], ['un mo…stre', 'n'], ['la la…gue', 'n'], ['un vola…t', 'n'], ['une ba…que', 'n'], ['un pi…ceau', 'n'], ['un lapi…', 'n'], ['la me…the', 'n'], ['un e…fant', 'n']];
  const MX = {
    q:['Complète avec « m » ou « n » : {m}', 'Fill in « m » or « n »: {m}', 'Completa con « m » o « n »: {m}', 'Setze « m » oder « n » ein: {m}', 'Completa con « m » o « n »: {m}', 'Completa com « m » ou « n »: {m}'],
    rm:['Devant m, b, p, on écrit « m » : lampe, jambe, pompier, timbre. Ici la lettre suivante est « {s} ».', 'Before m, b, p, write « m »: lampe, jambe, pompier, timbre. Here the next letter is « {s} ».', 'Delante de m, b, p, se escribe « m »: lampe, jambe, pompier, timbre. Aquí la letra siguiente es « {s} ».', 'Vor m, b, p schreibt man « m »: lampe, jambe, pompier, timbre. Hier ist der nächste Buchstabe « {s} ».', 'Davanti a m, b, p si scrive « m »: lampe, jambe, pompier, timbre. Stavolta la lettera successiva è « {s} ».', 'Antes de m, b, p escreve-se « m »: lampe, jambe, pompier, timbre. Aqui a letra seguinte é « {s} ».'],
    rn:['On écrit « n » partout ailleurs : seule une lettre m, b ou p juste après demande un « m ». Ici la lettre suivante est « {s} ».', 'Write « n » everywhere else: only an m, b or p right after needs an « m ». Here the next letter is « {s} ».', 'Se escribe « n » en los demás casos: solo una m, b o p justo después pide una « m ». Aquí la letra siguiente es « {s} ».', 'Sonst schreibt man « n »: Nur ein m, b oder p direkt danach verlangt ein « m ». Hier ist der nächste Buchstabe « {s} ».', 'Negli altri casi si scrive « n »: solo una m, b o p subito dopo richiede una « m ». Stavolta la lettera successiva è « {s} ».', 'Nos outros casos escreve-se « n »: só se escreve « m » quando a letra seguinte é m, b ou p. Aqui a letra seguinte é « {s} ».'],
    rfin:['Le mot se termine par ce son : on écrit « n » (lapin, volant…). « m » ne s’écrit que devant m, b, p.', 'The word ends with this sound: write « n » (lapin, volant…). « m » is only written before m, b, p.', 'La palabra termina con este sonido: se escribe « n » (lapin, volant…). « m » solo se escribe delante de m, b, p.', 'Das Wort endet mit diesem Laut: Man schreibt « n » (lapin, volant…). « m » schreibt man nur vor m, b, p.', 'La parola finisce con questo suono: si scrive « n » (lapin, volant…). « m » si scrive solo davanti a m, b, p.', 'A palavra termina com este som: escreve-se « n » (lapin, volant…). « m » só se escreve antes de m, b, p.'],
    v:['Regarde la lettre qui suit ! {r} 🔍', 'Look at the next letter! {r} 🔍', '¡Mira la letra que sigue! {r} 🔍', 'Schau auf den nächsten Buchstaben! {r} 🔍', 'Guarda la lettera che segue! {r} 🔍', 'Olha para a letra seguinte! {r} 🔍']
  };
  function genMbp(r, niveau, lang){
    const l = L3(lang), k = ix(l), [m, b] = pick(r, MB), suiv = m.split('…')[1].charAt(0) || '', R = !suiv || suiv === ' ' ? MX.rfin[k] : rem(b === 'm' ? MX.rm[k] : MX.rn[k], { s:suiv });
    const autre = b === 'm' ? 'n' : 'm';
    return Qg(l, rem(MX.q[k], { m:G(m) }), G(b), [[G(autre), rem(MX.v[k], { r:R })]], R);
  }
  Object.assign(GC, { pronoms:genPronoms, mbp:genMbp });
})();
