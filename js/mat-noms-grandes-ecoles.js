// Ami des mots — v10.94 : noms des chapitres et des domaines de la matière « Grandes écoles » dans les 5 langues de l'interface.
// Valeurs = [en, es, de, it, pt]. Ne remplace jamais un nom déjà présent. Les questions restent en français tant qu'elles ne
// sont pas traduites (le drapeau 🇫🇷 le signale). Les noms propres d'établissements et de concours ne se traduisent pas.
(function(){
  'use strict';
  const T = window.MATIERES_LANGUES; if(!T) return;
  const LANGUES = ['en', 'es', 'de', 'it', 'pt'];
  const NOM = ['Grandes écoles (top French institutions)', 'Grandes escuelas francesas', 'Französische Grandes écoles', 'Grandes écoles francesi', 'Grandes écoles francesas'];
  const DOM = {
    'Les établissements':['The institutions', 'Los centros', 'Die Hochschulen', 'Gli istituti', 'As instituições'],
    'Entraînement niveau concours':['Competitive-exam level practice', 'Entrenamiento de nivel concurso', 'Training auf Wettbewerbsniveau', 'Allenamento livello concorso', 'Treino de nível de concurso'],
    'Réussir écrits, oraux et orientation':['Succeeding in written and oral exams, and choosing a path', 'Aprobar escritos y orales, y orientarse', 'Schriftliche und mündliche Prüfungen bestehen und sich orientieren', 'Superare scritti e orali, e orientarsi', 'Ter sucesso nas provas escritas e orais, e orientar-se']
  };
  const CH = {
    'ge-x':['The École polytechnique (the X): entrance exam, Bachelor, engineering programme', 'La École polytechnique (la X): concurso, Bachelor, ciclo de ingeniero', 'Die École polytechnique (die X): Auswahlprüfung, Bachelor, Ingenieurstudium', 'L’École polytechnique (la X): concorso, Bachelor, ciclo di ingegneria', 'A École polytechnique (a X): concurso, Bachelor, ciclo de engenharia'],
    'ge-saclay':['Université Paris-Saclay: schools, faculties, research', 'La Université Paris-Saclay: escuelas, facultades, investigación', 'Die Université Paris-Saclay: Hochschulen, Fakultäten, Forschung', 'L’Université Paris-Saclay: scuole, facoltà, ricerca', 'A Université Paris-Saclay: escolas, faculdades, investigação'],
    'ge-paris-cite':['Université Paris Cité: faculties, health studies, the 2027 reform', 'La Université Paris Cité: facultades, salud, reforma de 2027', 'Die Université Paris Cité: Fakultäten, Gesundheitsstudium, Reform 2027', 'L’Université Paris Cité: facoltà, sanità, riforma 2027', 'A Université Paris Cité: faculdades, saúde, reforma de 2027'],
    'ge-maths':['Competitive-exam maths: algebra, analysis, probability', 'Matemáticas de nivel concurso: álgebra, análisis, probabilidad', 'Mathematik auf Wettbewerbsniveau: Algebra, Analysis, Wahrscheinlichkeit', 'Matematica livello concorso: algebra, analisi, probabilità', 'Matemática de nível de concurso: álgebra, análise, probabilidades'],
    'ge-physique':['Competitive-exam physics: waves, electromagnetism, thermodynamics, quantum', 'Física de nivel concurso: ondas, electromagnetismo, termodinámica, cuántica', 'Physik auf Wettbewerbsniveau: Wellen, Elektromagnetismus, Thermodynamik, Quantenphysik', 'Fisica livello concorso: onde, elettromagnetismo, termodinamica, quantistica', 'Física de nível de concurso: ondas, eletromagnetismo, termodinâmica, quântica'],
    'ge-info':['Competitive-exam computer science: algorithms, graphs, SQL', 'Informática de nivel concurso: algoritmos, grafos, SQL', 'Informatik auf Wettbewerbsniveau: Algorithmen, Graphen, SQL', 'Informatica livello concorso: algoritmi, grafi, SQL', 'Informática de nível de concurso: algoritmos, grafos, SQL'],
    'ge-oraux':['Succeeding in written and oral exams (khôlles, ADS, TIPE)', 'Aprobar escritos y orales (khôlles, ADS, TIPE)', 'Schriftliche und mündliche Prüfungen bestehen (Khôlles, ADS, TIPE)', 'Superare scritti e orali (khôlle, ADS, TIPE)', 'Ter sucesso nas provas escritas e orais (khôlles, ADS, TIPE)'],
    'ge-orientation':['Heading for a grande école after the baccalauréat', 'Orientarse hacia una gran escuela después del bachillerato', 'Nach dem Abitur den Weg zu einer Grande école finden', 'Orientarsi verso una grande école dopo la maturità', 'Orientar-se para uma grande école depois do secundário']
  };
  LANGUES.forEach((l, i) => {
    const d = T[l] = T[l] || { noms:{}, q:{} }; d.noms = d.noms || {}; d.q = d.q || {};
    const x = d.noms['grandes-ecoles'] = d.noms['grandes-ecoles'] || { dom:{}, ch:{} }; x.dom = x.dom || {}; x.ch = x.ch || {};
    if(!x.nom) x.nom = NOM[i];
    for(const [k, v] of Object.entries(DOM)) if(!x.dom[k]) x.dom[k] = v[i];
    for(const [k, v] of Object.entries(CH)) if(!x.ch[k]) x.ch[k] = v[i];
  });
})();
