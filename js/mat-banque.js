// Ami des mots — v10.78 : BANQUE, FINANCE ET ASSURANCE (après le bac) : métiers, comptes et paiements, crédit, épargne et
// marchés, réglementation et conformité, monnaie et banques centrales. 6 chapitres de 20 questions, une fiche par chapitre.
// Banques : js/mat-banque-banques.js (window.BANQUE_FINANCE). Pour comprendre, jamais un conseil d'investissement personnel.
(function(){
  'use strict';
  const M = window.MATIERES, B = window.BANQUE_FINANCE; if(!M || !M.ajouter || !B || M.trouver('banque')) return;
  const A = 'Le secteur et ses métiers', C = 'Les produits', R = 'Règles et économie';
  const L = [
    ['metiers', 'Les métiers de la banque et de la finance', A, 'metiers'],
    ['comptes-paiements', 'Comptes, moyens de paiement et sécurité', C, 'comptes'],
    ['credit', 'Le crédit : TAEG, usure, endettement, assurance emprunteur', C, 'credit'],
    ['epargne-marches', 'Épargne et marchés : livrets, actions, obligations, risque', C, 'epargne'],
    ['regulation', 'Réglementation et conformité : ACPR, AMF, blanchiment, Bâle', R, 'regulation'],
    ['monnaie', 'Monnaie, inflation et banques centrales', R, 'monnaie']
  ];
  const chapitres = L.filter(x => Array.isArray(B[x[3]]) && B[x[3]].length).map(([id, nom, dom, b]) => ({ id, nom, dom, niv:['Tle', 'Sup'], banque:B[b] }));
  if(!chapitres.length) return;
  M.ajouter({ id:'banque', nom:'Banque, finance et assurance', ic:'🏦', examens:{},
    noms:{ en:'Banking, finance and insurance', es:'Banca, finanzas y seguros', de:'Bankwesen, Finanzen und Versicherung', it:'Banca, finanza e assicurazioni', pt:'Banca, finanças e seguros' },
    chapitres });
  const NOMS = {
    dom:{ [A]:['The sector and its jobs', 'El sector y sus profesiones', 'Die Branche und ihre Berufe', 'Il settore e i suoi mestieri', 'O setor e as suas profissões'],
      [C]:['Products', 'Los productos', 'Die Produkte', 'I prodotti', 'Os produtos'],
      [R]:['Rules and economics', 'Normas y economía', 'Regeln und Wirtschaft', 'Regole ed economia', 'Regras e economia'] },
    ch:{ metiers:['Jobs in banking and finance', 'Las profesiones de la banca y las finanzas', 'Berufe in Bank und Finanzwesen', 'I mestieri della banca e della finanza', 'As profissões da banca e das finanças'],
      'comptes-paiements':['Accounts, payment methods and security', 'Cuentas, medios de pago y seguridad', 'Konten, Zahlungsmittel und Sicherheit', 'Conti, mezzi di pagamento e sicurezza', 'Contas, meios de pagamento e segurança'],
      credit:['Credit: APR, usury rate, debt ratio, borrower insurance', 'El crédito: TAE, usura, endeudamiento, seguro del prestatario', 'Kredit: effektiver Jahreszins, Wuchergrenze, Verschuldung, Restschuldversicherung', 'Il credito: TAEG, usura, indebitamento, assicurazione mutuo', 'O crédito: TAEG, usura, endividamento, seguro do mutuário'],
      'epargne-marches':['Savings and markets: savings accounts, shares, bonds, risk', 'Ahorro y mercados: libretas, acciones, bonos, riesgo', 'Sparen und Märkte: Sparbücher, Aktien, Anleihen, Risiko', 'Risparmio e mercati: libretti, azioni, obbligazioni, rischio', 'Poupança e mercados: cadernetas, ações, obrigações, risco'],
      regulation:['Regulation and compliance: supervisors, money laundering, Basel', 'Regulación y cumplimiento: supervisores, blanqueo, Basilea', 'Regulierung und Compliance: Aufsicht, Geldwäsche, Basel', 'Regolamentazione e conformità: vigilanza, riciclaggio, Basilea', 'Regulação e conformidade: supervisores, branqueamento, Basileia'],
      monnaie:['Money, inflation and central banks', 'Dinero, inflación y bancos centrales', 'Geld, Inflation und Zentralbanken', 'Moneta, inflazione e banche centrali', 'Moeda, inflação e bancos centrais'] }
  };
  const T = window.MATIERES_LANGUES || (window.MATIERES_LANGUES = {});
  ['en', 'es', 'de', 'it', 'pt'].forEach((l, i) => {
    const d = T[l] = T[l] || { noms:{}, q:{} }; d.noms = d.noms || {};
    const x = d.noms.banque = d.noms.banque || { dom:{}, ch:{} }; x.dom = x.dom || {}; x.ch = x.ch || {};
    for(const [k, v] of Object.entries(NOMS.dom)) if(!x.dom[k]) x.dom[k] = v[i];
    for(const [k, v] of Object.entries(NOMS.ch)) if(!x.ch[k]) x.ch[k] = v[i];
  });
})();
