// Ami des mots — v14.06 : ANGLAIS DE CE — PETITES PHRASES À L’INFINI (CE1 et CE2).
// « I’ve got… », « I like… / I don’t like… », « Can I have…, please? », « It’s… » (couleurs, météo), « There is / There are… ».
// Consigne et sens dans la langue de l’enfant (français, espagnol, allemand, italien, portugais) ; l’anglais à apprendre reste entre « ».
// Chaque piège est une erreur fréquente des débutants (calque du français, « s » oublié ou en trop, « a » oublié).
(function(){
  'use strict';
  const M = window.MATIERES; if(!M || !M.cours || !M.trouver('langlais')) return;
  const LG = ['fr', 'es', 'de', 'it', 'pt'], ix = l => Math.max(0, LG.indexOf(l)), L5 = l => LG[ix(l)];
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const melange = (r, l) => { const a = l.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const G = s => '« ' + s + ' »', rem = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k]);
  function Qg(l, enonce, bon, faux, regle){
    const vus = new Set([bon]), f = []; for(const [en, vanne] of faux){ if(!en || vus.has(en)) continue; vus.add(en); f.push({ en, vanne }); if(f.length === 3) break; }
    return { enonce, bon, faux:f, regle, lang:l };
  }
  // [fr, es, de, it, pt, anglais avec a/an]
  const ANIMAUX = [['un chien', 'un perro', 'einen Hund', 'un cane', 'um cão', 'a dog'], ['un chat', 'un gato', 'eine Katze', 'un gatto', 'um gato', 'a cat'], ['un lapin', 'un conejo', 'ein Kaninchen', 'un coniglio', 'um coelho', 'a rabbit'],
    ['un poisson', 'un pez', 'einen Fisch', 'un pesce', 'um peixe', 'a fish'], ['un vélo', 'una bici', 'ein Fahrrad', 'una bici', 'uma bicicleta', 'a bike'], ['un ballon', 'un balón', 'einen Ball', 'un pallone', 'uma bola', 'a ball'], ['une sœur', 'una hermana', 'eine Schwester', 'una sorella', 'uma irmã', 'a sister'], ['un frère', 'un hermano', 'einen Bruder', 'un fratello', 'um irmão', 'a brother']];
  // aliments au pluriel ou indénombrables : [fr, es, de, it, pt, anglais]
  const MIAM = [['les pommes', 'las manzanas', 'Äpfel', 'le mele', 'maçãs', 'apples'], ['les bananes', 'los plátanos', 'Bananen', 'le banane', 'bananas', 'bananas'], ['la pizza', 'la pizza', 'Pizza', 'la pizza', 'pizza', 'pizza'],
    ['le chocolat', 'el chocolate', 'Schokolade', 'il cioccolato', 'chocolate', 'chocolate'], ['les carottes', 'las zanahorias', 'Karotten', 'le carote', 'cenouras', 'carrots'], ['le lait', 'la leche', 'Milch', 'il latte', 'leite', 'milk'], ['les araignées', 'las arañas', 'Spinnen', 'i ragni', 'aranhas', 'spiders']];
  // objets demandés poliment : [fr, es, de, it, pt, anglais]
  const DEM = [['une pomme', 'una manzana', 'einen Apfel', 'una mela', 'uma maçã', 'an apple'], ['un crayon', 'un lápiz', 'einen Bleistift', 'una matita', 'um lápis', 'a pencil'], ['un verre d’eau', 'un vaso de agua', 'ein Glas Wasser', 'un bicchiere d’acqua', 'um copo de água', 'a glass of water'],
    ['une glace', 'un helado', 'ein Eis', 'un gelato', 'um gelado', 'an ice cream'], ['un biscuit', 'una galleta', 'einen Keks', 'un biscotto', 'uma bolacha', 'a biscuit'], ['une gomme', 'una goma', 'einen Radiergummi', 'una gomma', 'uma borracha', 'an eraser']];
  const METEO = [['il fait beau (il y a du soleil)', 'hace sol', 'es ist sonnig', 'c’è il sole', 'está sol', 'It’s sunny.'], ['il pleut', 'llueve', 'es regnet', 'piove', 'está a chover', 'It’s raining.'], ['il neige', 'nieva', 'es schneit', 'nevica', 'está a nevar', 'It’s snowing.'],
    ['il fait froid', 'hace frío', 'es ist kalt', 'fa freddo', 'está frio', 'It’s cold.'], ['il fait chaud', 'hace calor', 'es ist heiß', 'fa caldo', 'está calor', 'It’s hot.'], ['il y a du vent', 'hace viento', 'es ist windig', 'c’è vento', 'está vento', 'It’s windy.']];
  const T = {
    q:['Comment dit-on en anglais : « {s} » ?', '¿Cómo se dice en inglés: « {s} »?', 'Wie sagt man auf Englisch: « {s} »?', 'Come si dice in inglese: « {s} »?', 'Como se diz em inglês: « {s} »?'],
    jai:['J’ai {x}.', 'Tengo {x}.', 'Ich habe {x}.', 'Ho {x}.', 'Tenho {x}.'],
    jaime:['J’aime {x}.', 'Me gusta(n) {x}.', 'Ich mag {x}.', 'Mi piace / Mi piacciono {x}.', 'Gosto de {x}.'],
    jaimepas:['Je n’aime pas {x}.', 'No me gusta(n) {x}.', 'Ich mag keine {x}.', 'Non mi piace / Non mi piacciono {x}.', 'Não gosto de {x}.'],
    demande:['Est-ce que je peux avoir {x}, s’il te plaît ?', '¿Puedo tomar {x}, por favor?', 'Kann ich bitte {x} haben?', 'Posso avere {x}, per favore?', 'Posso ter {x}, por favor?'],
    ilya1:['Il y a {x} dans la classe.', 'Hay {x} en la clase.', 'Im Klassenzimmer gibt es {x}.', 'C’è {x} in classe.', 'Há {x} na sala.'],
    meteo:['Aujourd’hui, {x}.', 'Hoy {x}.', 'Heute: {x}.', 'Oggi {x}.', 'Hoje {x}.'],
    r:{ got:['« J’ai » se dit « I’ve got » (ou « I have »), avec « a » ou « an » devant le nom : I’ve got a dog. « I am » veut dire « je suis ».', '« Tengo » se dice « I’ve got » (o « I have »), con « a » o « an » delante del nombre: I’ve got a dog. « I am » significa « soy ».', '« Ich habe » heißt « I’ve got » (oder « I have »), mit « a » oder « an » vor dem Nomen: I’ve got a dog. « I am » heißt « ich bin ».', '« Ho » si dice « I’ve got » (o « I have »), con « a » o « an » davanti al nome: I’ve got a dog. « I am » vuol dire « sono ».', '« Tenho » diz-se « I’ve got » (ou « I have »), com « a » ou « an » antes do nome: I’ve got a dog. « I am » quer dizer « sou ».'],
      like:['« I like » + le nom, sans « the » quand on parle en général : I like apples. Au négatif : I don’t like spiders.', '« I like » + el nombre, sin « the » cuando se habla en general: I like apples. En negativo: I don’t like spiders.', '« I like » + Nomen, ohne « the », wenn man allgemein spricht: I like apples. Verneint: I don’t like spiders.', '« I like » + il nome, senza « the » quando si parla in generale: I like apples. Al negativo: I don’t like spiders.', '« I like » + o nome, sem « the » quando se fala em geral: I like apples. Na negativa: I don’t like spiders.'],
      can:['Pour demander poliment : « Can I have … , please? ». La phrase commence par « Can ».', 'Para pedir con educación: « Can I have … , please? ». La frase empieza por « Can ».', 'Höflich fragen: « Can I have … , please? ». Der Satz beginnt mit « Can ».', 'Per chiedere gentilmente: « Can I have … , please? ». La frase comincia con « Can ».', 'Para pedir com educação: « Can I have … , please? ». A frase começa por « Can ».'],
      there:['« Il y a » se dit « There is » pour une seule chose et « There are » pour plusieurs : There is a teacher, there are twenty pupils.', '« Hay » se dice « There is » para una cosa y « There are » para varias: There is a teacher, there are twenty pupils.', '« Es gibt » heißt « There is » für eine Sache und « There are » für mehrere: There is a teacher, there are twenty pupils.', '« C’è / Ci sono » si dice « There is » per una cosa e « There are » per più cose: There is a teacher, there are twenty pupils.', '« Há » diz-se « There is » para uma coisa e « There are » para várias: There is a teacher, there are twenty pupils.'],
      it:['Pour le temps qu’il fait, on commence par « It’s… » : It’s sunny, it’s raining, it’s cold.', 'Para el tiempo que hace se empieza por « It’s… »: It’s sunny, it’s raining, it’s cold.', 'Beim Wetter beginnt man mit « It’s… »: It’s sunny, it’s raining, it’s cold.', 'Per il tempo che fa si comincia con « It’s… »: It’s sunny, it’s raining, it’s cold.', 'Para o tempo que faz começa-se por « It’s… »: It’s sunny, it’s raining, it’s cold.'] },
    v:['Presque ! {r} 🇬🇧', '¡Casi! {r} 🇬🇧', 'Fast! {r} 🇬🇧', 'Quasi! {r} 🇬🇧', 'Quase! {r} 🇬🇧']
  };
  const nb = [['deux', 'dos', 'zwei', 'due', 'dois', 'two'], ['trois', 'tres', 'drei', 'tre', 'três', 'three'], ['dix', 'diez', 'zehn', 'dieci', 'dez', 'ten'], ['vingt', 'veinte', 'zwanzig', 'venti', 'vinte', 'twenty']];
  const CLASSE = [['tables', 'mesas', 'Tische', 'banchi', 'mesas', 'tables'], ['enfants', 'niños', 'Kinder', 'bambini', 'crianças', 'children'], ['chaises', 'sillas', 'Stühle', 'sedie', 'cadeiras', 'chairs']];
  const UN = [['une maîtresse', 'una maestra', 'eine Lehrerin', 'una maestra', 'uma professora', 'a teacher'], ['un tableau', 'una pizarra', 'eine Tafel', 'una lavagna', 'um quadro', 'a board'], ['une horloge', 'un reloj', 'eine Uhr', 'un orologio', 'um relógio', 'a clock']];
  function genPhrases(r, niveau, lang){
    const l = L5(lang), k = ix(l), x = r(), sans = s => s.replace(/^(a|an) /, '');
    let fr, bon, faux, R;
    if(x < .24){ const a = pick(r, ANIMAUX); fr = rem(T.jai[k], { x:a[k] }); bon = 'I’ve got ' + a[5] + '.'; R = T.r.got[k];
      faux = ['I am ' + a[5] + '.', 'I’ve got ' + sans(a[5]) + '.', 'I got ' + a[5] + '.']; }
    else if(x < .48){ const m = pick(r, MIAM), neg = m[5] === 'spiders' || r() < .3; fr = rem(T[neg ? 'jaimepas' : 'jaime'][k], { x:m[k] }); R = T.r.like[k];
      bon = neg ? 'I don’t like ' + m[5] + '.' : 'I like ' + m[5] + '.'; faux = neg ? ['I not like ' + m[5] + '.', 'I don’t likes ' + m[5] + '.', 'I like not ' + m[5] + '.'] : ['I likes ' + m[5] + '.', 'I like the ' + m[5] + ' in general.', 'Me like ' + m[5] + '.'];
      if(!neg) faux[1] = 'I liking ' + m[5] + '.'; }
    else if(x < .68){ const d = pick(r, DEM); fr = rem(T.demande[k], { x:d[k] }); bon = 'Can I have ' + d[5] + ', please?'; R = T.r.can[k];
      faux = ['I can have ' + d[5] + ', please?', 'Can I ' + d[5] + ', please?', 'Can I have ' + sans(d[5]) + ', please?']; }
    else if(x < .86 && niveau === 'CE2'){ if(r() < .5){ const u = pick(r, UN); fr = rem(T.ilya1[k], { x:u[k] }); bon = 'There is ' + u[5] + ' in the classroom.'; faux = ['There are ' + u[5] + ' in the classroom.', 'It has ' + u[5] + ' in the classroom.', 'There is ' + sans(u[5]) + ' in the classroom.']; }
      else { const n = pick(r, nb), c = pick(r, CLASSE); fr = rem(T.ilya1[k], { x:n[k] + ' ' + c[k] }); bon = 'There are ' + n[5] + ' ' + c[5] + ' in the classroom.'; faux = ['There is ' + n[5] + ' ' + c[5] + ' in the classroom.', 'It has ' + n[5] + ' ' + c[5] + ' in the classroom.', 'There are ' + n[5] + ' ' + (c[5] === 'children' ? 'childs' : c[5].replace(/s$/, '')) + ' in the classroom.']; }
      R = T.r.there[k]; }
    else { const w = pick(r, METEO); fr = rem(T.meteo[k], { x:w[k] }); bon = w[5]; R = T.r.it[k];
      faux = [w[5].replace('It’s', 'He’s'), w[5].replace('It’s', 'It'), w[5].replace('It’s ', 'Is ')]; }
    return Qg(l, rem(T.q[k], { s:fr }), G(bon), faux.map(f => [G(f), rem(T.v[k], { r:R })]), R);
  }
  M.cours('langlais', { id:'ce-en-petites-phrases', nom:'CE : petites phrases (I’ve got, I like, Can I have…, It’s…, There is…)', dom:'Vocabulaire et culture', niv:['CE1', 'CE2'], genLangues:['es', 'de', 'it', 'pt'], gen:genPhrases },
    { es:['CE: frases cortas (I’ve got, I like, Can I have…, It’s…, There is…)', null, null], de:['CE: kleine Sätze (I’ve got, I like, Can I have…, It’s…, There is…)', null, null], it:['CE: frasi brevi (I’ve got, I like, Can I have…, It’s…, There is…)', null, null], pt:['CE: frases curtas (I’ve got, I like, Can I have…, It’s…, There is…)', null, null] });
  window.AMI_GEN_EN_CE = { phrases:genPhrases };
})();
