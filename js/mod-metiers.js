// Ami des mots — v15.63 : 💼 onglet « Métiers » dans l’écran des matières.
// Tous les métiers et études supérieures de l’appli au même endroit, rangés par familles (santé, justice et sécurité,
// sciences et recherche, ingénierie et technique, éducation et entreprise, grandes études), avec une recherche,
// le métier ouvert en dernier en tête, et un accès direct (sans passer par le choix de la classe).
// Rien n’est envoyé de plus : le compteur anonyme des sections (niveau « Metiers ») existe déjà dans jeu.js.
(function(){
  'use strict';
  const M = window.AMI_MODULES; if(!M || !M.textes) return;
  const api = () => M.api, tx = (...a) => M.tx(...a);
  M.textes({
    '💼 Métiers':['💼 Careers', '💼 Profesiones', '💼 Berufe', '💼 Mestieri', '💼 Profissões'],
    'Choisis le métier ou les études que tu veux préparer : chaque carte ouvre directement ses cours, ses exercices et ses outils.':['Choose the career or studies you want to prepare for: each card opens its lessons, exercises and tools directly.', 'Elige la profesión o los estudios que quieres preparar: cada tarjeta abre directamente sus cursos, ejercicios y herramientas.', 'Wähle den Beruf oder das Studium, auf das du dich vorbereiten willst: Jede Karte öffnet direkt Kurse, Übungen und Werkzeuge.', 'Scegli il mestiere o gli studi che vuoi preparare: ogni scheda apre direttamente corsi, esercizi e strumenti.', 'Escolhe a profissão ou os estudos que queres preparar: cada cartão abre diretamente os cursos, exercícios e ferramentas.'],
    'Chercher un métier…':['Search for a career…', 'Buscar una profesión…', 'Einen Beruf suchen…', 'Cerca un mestiere…', 'Procurar uma profissão…'],
    'Repris là où tu t’étais arrêté':['Pick up where you left off', 'Retoma donde lo dejaste', 'Dort weitermachen, wo du aufgehört hast', 'Riprendi da dove eri rimasto', 'Retoma onde paraste'],
    'Aucun métier ne correspond à ta recherche.':['No career matches your search.', 'Ninguna profesión coincide con tu búsqueda.', 'Kein Beruf passt zu deiner Suche.', 'Nessun mestiere corrisponde alla ricerca.', 'Nenhuma profissão corresponde à tua pesquisa.'],
    '{0} chapitres':['{0} chapters', '{0} capítulos', '{0} Kapitel', '{0} capitoli', '{0} capítulos'],
    'Santé et soin':['Health and care', 'Salud y cuidados', 'Gesundheit und Pflege', 'Salute e cura', 'Saúde e cuidados'],
    'Justice et sécurité':['Justice and security', 'Justicia y seguridad', 'Justiz und Sicherheit', 'Giustizia e sicurezza', 'Justiça e segurança'],
    'Sciences et recherche':['Science and research', 'Ciencias e investigación', 'Wissenschaft und Forschung', 'Scienze e ricerca', 'Ciências e investigação'],
    'Ingénierie et technique':['Engineering and technology', 'Ingeniería y técnica', 'Ingenieurwesen und Technik', 'Ingegneria e tecnica', 'Engenharia e técnica'],
    'Éducation et entreprise':['Education and business', 'Educación y empresa', 'Bildung und Wirtschaft', 'Istruzione e impresa', 'Educação e empresa'],
    'Grandes études':['Higher studies', 'Estudios superiores', 'Hochschulstudium', 'Studi superiori', 'Estudos superiores']
  });
  // [id de la matière, famille, icône, intitulé, ce qu’on y travaille]
  const METIERS = [
    ['medecine', 'Santé et soin', '🩺', 'Médecine (PASS, LAS, premières années)', 'Anatomie, biochimie, génétique, pharmacologie, santé publique'],
    ['medecine-clinique', 'Santé et soin', '🏥', 'Médecine clinique et internat', 'Sémiologie, spécialités, cas cliniques, ECOS'],
    ['infirmier', 'Santé et soin', '💉', 'Infirmier (IFSI)', 'Soins, pharmacologie, calculs de doses, éthique, stages'],
    ['psychologie', 'Santé et soin', '🧠', 'Psychologue', 'Grands courants, mémoire, biais, développement, statistiques'],
    ['sophrologue', 'Santé et soin', '🧘', 'Sophrologue', 'Respiration, émotions, stress, sommeil, techniques'],
    ['police-scientifique', 'Justice et sécurité', '🔬', 'Technicien de police scientifique', 'Concours, traces, ADN, laboratoire virtuel, scène 3D'],
    ['droit', 'Justice et sécurité', '⚖️', 'Droit et métiers du droit', 'Institutions, contrats, responsabilité, droit pénal'],
    ['juriste', 'Justice et sécurité', '📜', 'Juriste', 'Grands arrêts, procédure, numérique, propriété intellectuelle'],
    ['astro', 'Sciences et recherche', '🔭', 'Astrophysique', 'Étoiles, galaxies, calculs d’astrophysicien'],
    ['astrophysicien', 'Sciences et recherche', '🌌', 'Astrophysicien', 'Relativité, trous noirs, cosmologie, exoplanètes'],
    ['mathematicien', 'Sciences et recherche', '🧮', 'Mathématicien', 'Raisonnement, arithmétique, nombres complexes'],
    ['geneticien', 'Sciences et recherche', '🧬', 'Généticien', 'ADN, mutations, CRISPR, génétique des populations'],
    ['geophysicien', 'Sciences et recherche', '🌋', 'Géophysicien', 'Sismologie, plaques, magnétisme, gravité'],
    ['geologue', 'Sciences et recherche', '🪨', 'Géologue et climatologue', 'Roches, paléoclimats, océans, risques naturels'],
    ['scientifique', 'Sciences et recherche', '⚗️', 'Chercheur scientifique', 'Méthode, grandes découvertes, physique quantique'],
    ['nasa', 'Sciences et recherche', '🚀', 'Objectif NASA', 'Missions, fusées, orbites, métiers du spatial'],
    ['ingenieur', 'Ingénierie et technique', '⚙️', 'Ingénieur', 'Prépas, écoles, sciences de l’ingénieur'],
    ['informatique', 'Ingénierie et technique', '💻', 'Informatique et cybersécurité', 'Programmation, réseaux, sécurité, données'],
    ['prototypiste-aero', 'Ingénierie et technique', '🛩️', 'Prototypiste en aéronautique', 'Plans, matériaux, usinage, composites, essais'],
    ['aerospatial', 'Ingénierie et technique', '✈️', 'Aéronautique et spatial', 'Forces du vol, lanceurs, orbites, métiers'],
    ['batiment', 'Ingénierie et technique', '🔧', 'Électricien, chauffagiste, frigoriste', 'Circuits, chaudières, froid, climatisation, sécurité'],
    ['architecte', 'Ingénierie et technique', '🏛️', 'Architecte', 'Études, conception, chantier, réglementation'],
    ['enseignant', 'Éducation et entreprise', '🍎', 'Enseignant', 'CRPE, CAPES, agrégation, pédagogie, évaluation'],
    ['banque', 'Éducation et entreprise', '🏦', 'Banque, finance et assurance', 'Crédit, placements, risques, réglementation'],
    ['rh', 'Éducation et entreprise', '👥', 'Ressources humaines (RH, RRH)', 'Recrutement, contrat, paie, formation, CSE'],
    ['bachelor-commerce', 'Éducation et entreprise', '📈', 'Commerce, marketing et vente (bachelor)', 'Concours post-bac, marketing, vente, finance, international'],
    ['grandes-ecoles', 'Grandes études', '🎓', 'Grandes écoles', 'Prépas, concours, écoles d’ingénieurs et de commerce'],
    ['master', 'Grandes études', '🎓', 'Niveau master', 'Mathématiques, médecine, droit, physique']
  ];
  const FAMILLES = ['Santé et soin', 'Justice et sécurité', 'Sciences et recherche', 'Ingénierie et technique', 'Éducation et entreprise', 'Grandes études'];
  // Les intitulés de jeu.js ont leurs traductions dans window.L ; sinon le français reste affiché.
  const tt = s => { const v = tx(s); if(v !== s) return v; try{ const ui = api().base().ui; return window.L && ui !== 'fr' ? window.L(s, ui) : s; }catch(e){ return s; } };
  const dispo = () => METIERS.filter(m => window.MATIERES && window.MATIERES.trouver(m[0]));
  const sans = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let recherche = '';
  function carte(m){ const A = api(), esc = A.esc, mt = window.MATIERES.trouver(m[0]), n = (mt.chapitres || []).length;
    return '<button class="carte-anglais carte-metier" data-a="matiere" data-v="' + esc(m[0]) + '" data-o="classe"><span class="ic" aria-hidden="true">' + m[2] + '</span><strong>' + esc(tt(m[3])) + '</strong><small>' + esc(tt(m[4])) + ' · ' + esc(tx('{0} chapitres', n)) + '</small></button>'; }
  function liste(){
    const l = dispo(), q = sans(recherche.trim()), vus = q ? l.filter(m => sans(m[3] + ' ' + m[4] + ' ' + m[1] + ' ' + tt(m[3]) + ' ' + tt(m[4])).includes(q)) : l;
    if(!vus.length) return '<p class="petit">' + api().esc(tx('Aucun métier ne correspond à ta recherche.')) + '</p>';
    return FAMILLES.map(f => { const x = vus.filter(m => m[1] === f); return x.length ? '<section class="domaine metiers-famille"><h3>' + api().esc(tx(f)) + '</h3><div class="cartes-anglais">' + x.map(carte).join('') + '</div></section>' : ''; }).join('');
  }
  function ecran(){
    const A = api(), esc = A.esc, der = A.etatMatieres && A.etatMatieres().derniere, mDer = METIERS.find(m => m[0] === der && window.MATIERES.trouver(m[0]));
    A.poser(A.barre('matieres') + '<main class="coin-anglais matieres-ecran metiers-ecran"><h2>' + esc(tx('💼 Métiers')) + '</h2><p class="pieges-intro">' + esc(tx('Choisis le métier ou les études que tu veux préparer : chaque carte ouvre directement ses cours, ses exercices et ses outils.')) + '</p>' +
      '<p><input type="search" id="metiers-cherche" class="champ" placeholder="' + esc(tx('Chercher un métier…')) + '" aria-label="' + esc(tx('Chercher un métier…')) + '" value="' + esc(recherche) + '"></p>' +
      (mDer && !recherche ? '<section class="domaine"><h3>' + esc(tx('Repris là où tu t’étais arrêté')) + '</h3><div class="cartes-anglais">' + carte(mDer) + '</div></section>' : '') +
      '<div id="metiers-liste">' + liste() + '</div></main>');
    const champ = document.getElementById('metiers-cherche');
    if(champ) champ.addEventListener('input', () => { recherche = champ.value; const z = document.getElementById('metiers-liste'); if(z) z.innerHTML = liste(); });
  }
  if(!M.cartes['matieres-haut']) M.cartes['matieres-haut'] = [];
  Object.assign(M.actions, { metiers:() => ecran() });
  window.AMI_METIERS = { METIERS, FAMILLES, dispo };
})();
