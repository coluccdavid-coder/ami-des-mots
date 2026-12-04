// Ami des mots — v8.7 : chargement à la demande des traductions italiennes et portugaises des matières (≈ 1,7 Mo).
// Ces fichiers ne servent qu'aux joueurs dont l'interface est en italien ou en portugais : ils ne sont plus chargés au démarrage
// pour tout le monde. Ils sont chargés (dans l'ordre) quand la langue de l'interface (attribut lang de <html>) passe à « it » ou « pt »,
// une fois le jeu entièrement chargé. Le service worker les garde quand même hors connexion.
(function(){
  'use strict';
  const A_LA_DEMANDE = {
    it:['js/mat-trad-it-svt.js', 'js/mat-trad-it-svt-premiere.js', 'js/mat-trad-it-svt-spe.js', 'js/mat-trad-it-svt-premiere-t1.js', 'js/mat-trad-it-physique.js', 'js/mat-trad-it-techno.js', 'js/mat-trad-it-histoire.js', 'js/mat-trad-it-lycee.js', 'js/mat-trad-it-sup.js', 'js/mat-trad-it-sante.js', 'js/mat-trad-it-geopol.js', 'js/mat-trad-it-humanites.js', 'js/mat-trad-it-informatique.js', 'js/mat-trad-it-arts-eps-lca.js', 'js/mat-trad-it-nasa.js', 'js/mat-trad-it-experts.js', 'js/mat-trad-it-medecine.js', 'js/mat-trad-it-droit.js', 'js/mat-trad-it-niveaux2026.js', 'js/mat-trad-it-si-llcer.js', 'js/mat-trad-it-v1095.js', 'js/mat-trad-it-mathematicien-1re.js', 'js/mat-trad-it-mathematicien-licence.js', 'js/mat-trad-it-geneticien-licence.js', 'js/mat-trad-it-geneticien-master.js', 'js/mat-trad-it-experts-2.js', 'js/mat-trad-it-juriste-astro-2.js', 'js/mat-trad-it-astrophysicien-ingenieur.js', 'js/mat-trad-it-geologue-banque-2.js', 'js/mat-trad-it-geo-1re-t1.js', 'js/mat-trad-it-grandes-ecoles.js', 'js/mat-trad-it-arts-eps-college.js', 'js/mat-trad-it-svt2-hlp1.js', 'js/mat-trad-it-ses1.js', 'js/mat-trad-it-ses-1re-t1.js', 'js/mat-trad-it-hggsp-plus.js', 'js/mat-trad-it-lca-plus.js', 'js/mat-trad-it-si-llcer-plus.js', 'js/mat-trad-it-llcer-es.js', 'js/mat-trad-it-llcer-de.js', 'js/mat-trad-it-clinique-plus.js', 'js/mat-trad-it-medecine-expert.js', 'js/mat-trad-it-scientifique.js', 'js/mat-trad-it-scientifique-2.js', 'js/mat-trad-it-svt3-meiose.js', 'js/mat-trad-it-techno-2024.js', 'js/mat-trad-it-arts-college-2.js', 'js/mat-trad-it-eps-college-2.js', 'js/mat-trad-it-lv2-college-2.js', 'js/mat-trad-it-anglais-c2.js', 'js/mat-trad-it-svt-college-2.js', 'js/mat-trad-it-parcoursup-2027.js'],
    pt:['js/mat-trad-pt-svt.js', 'js/mat-trad-pt-svt-premiere.js', 'js/mat-trad-pt-svt-spe.js', 'js/mat-trad-pt-svt-premiere-t1.js', 'js/mat-trad-pt-physique.js', 'js/mat-trad-pt-techno.js', 'js/mat-trad-pt-histoire.js', 'js/mat-trad-pt-lycee.js', 'js/mat-trad-pt-sup.js', 'js/mat-trad-pt-sante.js', 'js/mat-trad-pt-geopol.js', 'js/mat-trad-pt-humanites.js', 'js/mat-trad-pt-informatique.js', 'js/mat-trad-pt-arts-eps-lca.js', 'js/mat-trad-pt-nasa.js', 'js/mat-trad-pt-experts.js', 'js/mat-trad-pt-medecine.js', 'js/mat-trad-pt-droit.js', 'js/mat-trad-pt-niveaux2026.js', 'js/mat-trad-pt-si-llcer.js', 'js/mat-trad-pt-v1095.js', 'js/mat-trad-pt-mathematicien-1re.js', 'js/mat-trad-pt-mathematicien-licence.js', 'js/mat-trad-pt-geneticien-licence.js', 'js/mat-trad-pt-geneticien-master.js', 'js/mat-trad-pt-experts-2.js', 'js/mat-trad-pt-juriste-astro-2.js', 'js/mat-trad-pt-astrophysicien-ingenieur.js', 'js/mat-trad-pt-geologue-banque-2.js', 'js/mat-trad-pt-geo-1re-t1.js', 'js/mat-trad-pt-grandes-ecoles.js', 'js/mat-trad-pt-arts-eps-college.js', 'js/mat-trad-pt-svt2-hlp1.js', 'js/mat-trad-pt-ses1.js', 'js/mat-trad-pt-ses-1re-t1.js', 'js/mat-trad-pt-hggsp-plus.js', 'js/mat-trad-pt-lca-plus.js', 'js/mat-trad-pt-si-llcer-plus.js', 'js/mat-trad-pt-llcer-es.js', 'js/mat-trad-pt-llcer-de.js', 'js/mat-trad-pt-clinique-plus.js', 'js/mat-trad-pt-medecine-expert.js', 'js/mat-trad-pt-scientifique.js', 'js/mat-trad-pt-scientifique-2.js', 'js/mat-trad-pt-svt3-meiose.js', 'js/mat-trad-pt-techno-2024.js', 'js/mat-trad-pt-arts-college-2.js', 'js/mat-trad-pt-eps-college-2.js', 'js/mat-trad-pt-lv2-college-2.js', 'js/mat-trad-pt-anglais-c2.js', 'js/mat-trad-pt-svt-college-2.js', 'js/mat-trad-pt-parcoursup-2027.js']
  };
  const promesses = {};
  let pret = document.readyState !== 'loading';
  function un(src){
    return new Promise(res => {
      if(document.querySelector('script[data-langue-src="' + src + '"]')) return res();
      const s = document.createElement('script'); s.src = src; s.async = false; s.dataset.langueSrc = src;
      s.onload = () => res(); s.onerror = () => res();   // hors ligne et absent du cache : on reste en français, sans bloquer
      document.head.appendChild(s);
    });
  }
  function charger(l){
    if(!A_LA_DEMANDE[l]) return Promise.resolve(false);
    if(!promesses[l]) promesses[l] = A_LA_DEMANDE[l].reduce((p, f) => p.then(() => un(f)), Promise.resolve()).then(() => {
      try{ document.dispatchEvent(new CustomEvent('ami:langue-chargee', { detail:{ langue:l } })); }catch(e){}
      return true;
    });
    return promesses[l];
  }
  const verifier = () => { if(pret) charger((document.documentElement.lang || '').slice(0, 2).toLowerCase()); };
  if(!pret) document.addEventListener('DOMContentLoaded', () => { pret = true; verifier(); });
  try{ new MutationObserver(verifier).observe(document.documentElement, { attributes:true, attributeFilter:['lang'] }); }catch(e){}
  verifier();
  window.AMI_LANGUES = { A_LA_DEMANDE, charger, charge:l => !!promesses[l] };
})();
