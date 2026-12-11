// Ami des mots — v13.95 : ANGLAIS DE CE1 et de CE2 (langues vivantes, cycle 2, premiers pas vers le niveau A1).
// Cinq petits chapitres à l’infini, avec les mots les plus simples : couleurs et animaux, famille et corps, école et goûter,
// nombres et jours, saluer et se présenter. Ils réutilisent les générateurs de l’anglais de CM (js/mat-anglais-cm.js) :
// consignes, vannes et explications en français, espagnol, allemand, italien et portugais ; l’anglais à apprendre reste entre « ».
(function(){
  'use strict';
  const M = window.MATIERES, G = window.AMI_GEN_CM; if(!M || !M.cours || !M.trouver('langlais') || !G || !G.enMots) return;
  const LL = ['es', 'de', 'it', 'pt'], VOC = 'Vocabulaire et culture', CE = ['CE1', 'CE2'];
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  // Les générateurs de CM sont réglés sur le CM1 : les mots et les nombres les plus simples (nombres jusqu’à 31).
  const ch = (id, nom, fn, reglages, noms) => M.cours('langlais', { id, nom, dom:VOC, niv:CE.slice(), genLangues:LL.slice(),
    gen:(r, niveau, lang) => { for(let i = 0; i < 25; i++){ const q = fn(r, 'CM1', lang, pick(r, reglages)); if(q && q.faux.length >= 2) return q; } return null; } },
    { es:[noms[0], null, null], de:[noms[1], null, null], it:[noms[2], null, null], pt:[noms[3], null, null] });
  ch('ce-en-couleurs-animaux', 'CE : les couleurs et les animaux', G.enMots, [{ theme:'couleurs' }, { theme:'animaux' }],
    ['CE: los colores y los animales', 'CE: Farben und Tiere', 'CE: i colori e gli animali', 'CE: as cores e os animais']);
  ch('ce-en-famille-corps', 'CE : la famille et le corps', G.enMots, [{ theme:'famille' }, { theme:'corps' }],
    ['CE: la familia y el cuerpo', 'CE: die Familie und der Körper', 'CE: la famiglia e il corpo', 'CE: a família e o corpo']);
  ch('ce-en-ecole-nourriture', 'CE : l’école et le goûter', G.enMots, [{ theme:'ecole' }, { theme:'nourriture' }],
    ['CE: la escuela y la merienda', 'CE: die Schule und das Essen', 'CE: la scuola e la merenda', 'CE: a escola e o lanche']);
  ch('ce-en-nombres-jours', 'CE : les nombres jusqu’à 31 et les jours de la semaine', G.enNombres, [{ type:'nb' }, { type:'nb' }, { type:'jours' }],
    ['CE: los números hasta el 31 y los días de la semana', 'CE: die Zahlen bis 31 und die Wochentage', 'CE: i numeri fino a 31 e i giorni della settimana', 'CE: os números até 31 e os dias da semana']);
  ch('ce-en-saluer', 'CE : saluer, se présenter, parler en classe', G.enPhrases, [{}],
    ['CE: saludar, presentarse, hablar en clase', 'CE: grüßen, sich vorstellen, im Unterricht sprechen', 'CE: salutare, presentarsi, parlare in classe', 'CE: cumprimentar, apresentar-se, falar na aula']);
})();
