// Ami des mots — v14.91 : en terminale STI2D, presque tous les chapitres étaient rangés dans une seule colonne « 2I2D » (29 sur 32).
// Chaque chapitre de terminale qui relève surtout d’un enseignement spécifique est rangé sous cet enseignement (AC, EE, ITEC, SIN) ;
// le tronc commun garde le domaine 2I2D. Aucun chapitre ni aucune question n’est ajouté ou retiré.
(function(){
  'use strict';
  const M = window.MATIERES, m = M && M.trouver && M.trouver('sti2d'); if(!m) return;
  const I2 = 'Ingénierie, innovation et développement durable (2I2D)';
  const AC = 'Spécialité AC — architecture et construction', EE = 'Spécialité EE — énergies et environnement',
    ITEC = 'Spécialité ITEC — innovation technologique et éco-conception', SIN = 'Spécialité SIN — systèmes d’information et numérique';
  const PAR = {
    'sti2d-ac-tle':AC, 'sti2d50-bepos':AC, 'sti2d50-reseau-eau':AC, 'sti2d50-acoustique':AC, 'sti2d50-ponts':AC,
    'sti2d-ee-tle':EE, 'sti2d50-solaire-toit':EE, 'sti2d50-recharge-ve':EE, 'sti2d50-securite-elec':EE, 'sti2d50-energie-industrie':EE, 'sti2d50-puissances':EE, 'sti2d50-alimentations':EE, 'sti2d50-machines':EE,
    'sti2d-itec-tle':ITEC, 'sti2d50-ferroviaire':ITEC, 'sti2d50-auto-mecatronique':ITEC, 'sti2d50-rdm-poutres':ITEC,
    'sti2d-sin-tle':SIN, 'sti2d50-grafcet':SIN, 'sti2d50-logistique':SIN, 'sti2d50-sous-reseaux':SIN };
  for(const c of m.chapitres) if(PAR[c.id] && c.dom === I2) c.dom = PAR[c.id];
  // ordre : tronc commun, puis AC, EE, ITEC, SIN (l’ordre des colonnes suit celui des chapitres)
  const rang = d => [I2, AC, EE, ITEC, SIN].indexOf(d);
  const tle = m.chapitres.filter(c => rang(c.dom) >= 0 && c.niv.join() === 'Tle'), pos = tle.map(c => m.chapitres.indexOf(c)).sort((a, b) => a - b);
  const tries = tle.slice().sort((a, b) => rang(a.dom) - rang(b.dom)); pos.forEach((p, i) => { m.chapitres[p] = tries[i]; });
  const DOM = {
    [AC]:['AC specialism — architecture and construction', 'Especialidad AC — arquitectura y construcción', 'Vertiefung AC — Architektur und Bauwesen', 'Specializzazione AC — architettura e costruzione', 'Especialidade AC — arquitetura e construção'],
    [EE]:['EE specialism — energy and environment', 'Especialidad EE — energías y medio ambiente', 'Vertiefung EE — Energie und Umwelt', 'Specializzazione EE — energie e ambiente', 'Especialidade EE — energias e ambiente'],
    [ITEC]:['ITEC specialism — technological innovation and eco-design', 'Especialidad ITEC — innovación tecnológica y ecodiseño', 'Vertiefung ITEC — technologische Innovation und Ökodesign', 'Specializzazione ITEC — innovazione tecnologica ed ecoprogettazione', 'Especialidade ITEC — inovação tecnológica e ecodesign'],
    [SIN]:['SIN specialism — information systems and digital technology', 'Especialidad SIN — sistemas de información y digital', 'Vertiefung SIN — Informationssysteme und Digitaltechnik', 'Specializzazione SIN — sistemi informativi e digitale', 'Especialidade SIN — sistemas de informação e digital'] };
  const T = window.MATIERES_LANGUES || (window.MATIERES_LANGUES = {});
  ['en', 'es', 'de', 'it', 'pt'].forEach((l, i) => { const d = T[l] = T[l] || { noms:{}, q:{} }; d.noms = d.noms || {};
    const x = d.noms.sti2d = d.noms.sti2d || { dom:{}, ch:{} }; x.dom = x.dom || {};
    for(const [k, v] of Object.entries(DOM)) if(!x.dom[k]) x.dom[k] = v[i]; });
  window.AMI_STI2D_SPECIALITES = PAR;
})();
