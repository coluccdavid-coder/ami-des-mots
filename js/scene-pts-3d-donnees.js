// Ami des mots — v15.62 : données de la scène d’infraction en 3D (concours de technicien de police scientifique).
// Script classique, chargé avant la 3D : il sert aussi à la « version simple » (js/secours-3d.js) quand la 3D n’est pas disponible.
// Chaque trace : où elle est, ce qu’on voit, si elle est latente (visible seulement en lumière spécialisée), la bonne technique,
// trois techniques plausibles mais fausses, et l’explication. Contenus pédagogiques construits pour l’appli.
window.SCENES_PTS = window.SCENES_PTS || {};
window.SCENES_PTS.appartement = {
  icone:'🏠', court:'Appartement cambriolé',
  titre:'Cambriolage d’un appartement',
  intro:'Cambriolage d’un appartement en journée. La porte a été forcée, la fenêtre est brisée, la commode a été fouillée. Tu es le technicien de police scientifique : fais les constatations dans l’ordre.',
  regles:[
    'Avant d’entrer : tenue de protection complète (combinaison, gants, masque, surchaussures, charlotte).',
    'Avant toute action : photographier la vue d’ensemble, puis chaque trace en place avec un témoin métrique.',
    'Chercher aussi l’invisible : les traces latentes apparaissent avec une lumière spécialisée.',
    'Un indice, un cavalier numéroté, un emballage adapté, un scellé.'
  ],
  traces:[
    { id:'pesee', mots:['pesée', 'moulage', 'outil'], nom:'Trace de pesée sur la porte', ou:'porte', vue:'Des marques d’outil sont écrasées dans le bois du chambranle, au niveau de la serrure.',
      bon:'Photographier à l’échelle, puis mouler la trace au silicone', faux:['Essayer un tournevis dans la marque pour comparer', 'Passer de la poudre noire sur la marque', 'Écouvillonner la marque pour l’ADN avant toute photo'],
      expl:'Une trace d’outil se fixe en photo avec un témoin métrique, puis se moule : le moulage garde les stries qu’on comparera à un outil saisi. Essayer un outil dans la trace la détruirait.' },
    { id:'verre', mots:['verre', 'fragment', 'éclat'], nom:'Fragments de verre sous la fenêtre', ou:'fenetre', vue:'Des éclats de la vitre brisée sont tombés à l’intérieur, sur le parquet.',
      bon:'Prélever des fragments dans une boîte rigide, après photo, pour une comparaison avec la vitre', faux:['Balayer les éclats pour sécuriser la pièce', 'Mettre tous les éclats dans un sachet souple avec les autres objets', 'Recoller les morceaux sur place'],
      expl:'Les fragments se prélèvent dans une boîte rigide, séparément : on pourra les comparer à la vitre et à d’éventuels éclats retrouvés sur les vêtements d’un suspect (indice de réfraction, épaisseur).' },
    { id:'fibres', mots:['fibre'], nom:'Fibres rouges sur le cadre de la fenêtre', ou:'fenetre', vue:'Quelques fibres textiles rouges sont accrochées aux échardes du cadre.',
      bon:'Les prélever à la pince propre ou au ruban adhésif, puis les placer dans un sachet scellé', faux:['Souffler dessus pour les dégager', 'Les laisser : elles sont trop petites pour servir', 'Les passer à la ninhydrine'],
      expl:'Principe d’échange : les fibres peuvent venir des vêtements de l’auteur. Pince propre ou ruban adhésif, sachet fermé et numéroté ; au laboratoire, microscopie et spectroscopie les compareront.' },
    { id:'semelle', mots:['semelle', 'chaussure', 'électrostatique'], nom:'Traces de semelles dans la poussière', ou:'sol', vue:'Des empreintes de chaussures poussiéreuses vont de la fenêtre vers la commode.',
      bon:'Photographier en lumière rasante avec un témoin, puis relever la trace par feuille électrostatique', faux:['Marcher à côté pour comparer avec ma chaussure', 'Passer l’aspirateur pour récupérer la poussière', 'Verser du plâtre liquide sur le parquet'],
      expl:'Une trace de poussière sur un sol dur se photographie en lumière rasante, puis se relève par film électrostatique. Le plâtre sert aux traces en creux dans un sol meuble.' },
    { id:'canette', mots:['canette', 'goulot', 'écouvillon'], nom:'Canette de soda entamée', ou:'sol', vue:'Une canette ouverte, qui n’appartient pas à la victime, est posée au pied de la commode.',
      bon:'Écouvillonner le goulot (écouvillon humide puis sec), laisser sécher, emballer en papier', faux:['La jeter : elle n’apprend rien', 'La mettre humide dans un sachet plastique fermé', 'La rincer pour enlever le sucre'],
      expl:'Le goulot peut porter de la salive, donc de l’ADN. Double écouvillonnage, séchage, emballage papier : le plastique favoriserait les moisissures qui dégradent l’ADN.' },
    { id:'gant', mots:['gant'], nom:'Gant de laine abandonné', ou:'fenetre', vue:'Un gant de laine sombre est tombé près de la fenêtre.',
      bon:'Le saisir avec des gants propres et le placer dans une enveloppe en papier pour rechercher l’ADN à l’intérieur', faux:['L’enfiler pour vérifier la taille', 'Le secouer pour faire tomber les débris', 'Le mettre dans le même sac que la canette'],
      expl:'L’intérieur d’un gant porté contient des cellules de peau : de l’ADN de contact. Un objet par emballage, en papier, sans le manipuler inutilement.' },
    { id:'verre-table', mots:['verre à boire', 'cyanoacrylate'], nom:'Verre à boire sur la table', ou:'table', latent:true, vue:'Un verre propre en apparence. À l’œil nu, rien de visible.',
      vueLatente:'Sous la lumière spécialisée, une trace papillaire latente apparaît sur la paroi du verre.',
      bon:'Révéler la trace par fumigation au cyanoacrylate au laboratoire, puis la photographier', faux:['Pulvériser de la ninhydrine sur le verre', 'Essuyer le verre pour mieux voir', 'Le laver avant de l’emballer'],
      expl:'Le verre est lisse et non poreux, et l’objet est transportable : la fumigation au cyanoacrylate fixe la trace, qu’on peut ensuite contraster et photographier. La ninhydrine est réservée aux supports poreux.' },
    { id:'poignee', mots:['poignée', 'poudre'], nom:'Poignée vernie de la commode', ou:'commode', latent:true, vue:'Une poignée en bois verni. À l’œil nu, rien de visible.',
      vueLatente:'Sous la lumière spécialisée, une trace digitale se dessine sur la poignée.',
      bon:'Révéler la trace à la poudre adaptée au pinceau, puis la relever sur un support adhésif', faux:['Démonter la commode entière pour l’emporter', 'Passer un chiffon humide sur la poignée', 'Utiliser un révélateur pour papier mouillé'],
      expl:'Sur une surface lisse non poreuse et sèche, qu’on ne peut pas emporter, la poudre au pinceau puis le relevage par adhésif sont la technique de terrain classique.' },
    { id:'lettre', mots:['lettre', 'ninhydrine', 'DFO'], nom:'Lettre tombée au sol', ou:'sol', latent:true, vue:'Une lettre manuscrite sortie d’un tiroir. À l’œil nu, rien de particulier.',
      vueLatente:'Sous la lumière spécialisée, des traces de doigts apparaissent sur le papier.',
      bon:'L’emballer à plat dans une pochette en papier ; au laboratoire, révélation au DFO puis à la ninhydrine', faux:['Passer de la poudre magnétique sur place', 'La plier en quatre pour la ranger', 'La mettre dans un sachet plastique humide'],
      expl:'Le papier est poreux : les acides aminés de la sueur y pénètrent. On emballe à plat, et le laboratoire révèle au DFO puis à la ninhydrine, dans cet ordre.' },
    { id:'tournevis', mots:['tournevis'], nom:'Tournevis au pied de la porte', ou:'porte', vue:'Un tournevis plat, à la lame marquée, est posé au sol près de l’entrée.',
      bon:'Le photographier en place, le saisir par des zones peu touchées et l’emballer dans un contenant rigide', faux:['Le ranger dans la boîte à outils de la victime', 'Essayer sa lame dans la trace de pesée', 'Le tenir par le manche à mains nues'],
      expl:'L’outil peut porter des traces papillaires et de l’ADN sur le manche, et sa lame sera comparée au moulage de la trace de pesée au laboratoire, jamais sur place.' }
  ],
  vues:{ ensemble:'Vue d’ensemble', porte:'Porte d’entrée', fenetre:'Fenêtre', table:'Table', commode:'Commode', sol:'Sol' }
};

// v15.64 : deux autres scènes — un véhicule volé retrouvé dans un parking souterrain, un départ de feu dans un local à poubelles.
window.SCENES_PTS.vehicule = {
  icone:'🚗', court:'Véhicule volé retrouvé',
  titre:'Véhicule volé retrouvé dans un parking',
  intro:'Une voiture volée la veille a été retrouvée dans un parking souterrain. La vitre du conducteur est brisée et l’antivol de direction a été forcé. Le véhicule a peut-être servi à commettre un cambriolage : fais les constatations avant son enlèvement.',
  regles:[
    'Ne jamais conduire ni déplacer le véhicule avant les constatations : on y ajouterait ses propres traces.',
    'Photographier le véhicule sous tous les angles, plaques et numéro de série compris, avant d’ouvrir les portières.',
    'Les zones touchées par un conducteur sont prioritaires : volant, levier de vitesses, rétroviseur, poignées.',
    'Un indice, un cavalier numéroté, un emballage adapté, un scellé.'
  ],
  traces:[
    { id:'v-verre', mots:['verre', 'fragment', 'vitre'], nom:'Fragments de la vitre du conducteur', ou:'portiere', vue:'Des éclats de verre trempé couvrent le siège conducteur et le sol du parking.',
      bon:'Prélever des fragments dans une boîte rigide, après photo, pour une comparaison avec des éclats retrouvés sur un suspect', faux:['Les balayer pour pouvoir s’asseoir', 'Les secouer hors du véhicule par la portière', 'Les ramasser à mains nues dans un sachet souple'],
      expl:'Le verre trempé éclate en petits cubes : on en prélève dans une boîte rigide. Des éclats identiques sur les vêtements d’un suspect pourront être comparés par leur indice de réfraction et leur composition.' },
    { id:'v-neiman', mots:['antivol', 'neiman', 'outil'], nom:'Antivol de direction forcé', ou:'interieur', vue:'Le cache sous le volant est arraché ; le barillet de l’antivol porte des marques d’outil.',
      bon:'Photographier, puis faire démonter le barillet et le placer sous scellé rigide pour comparer ses traces à un outil saisi', faux:['Essayer de démarrer avec un tournevis pour vérifier', 'Gratter les marques pour mieux les voir', 'Laisser la pièce en place : seule la photo compte'],
      expl:'Les marques laissées par l’outil sur le barillet se comparent au laboratoire avec un outil saisi. On conserve la pièce entière, sous scellé rigide, sans jamais tester un outil dedans.' },
    { id:'v-volant', mots:['volant', 'ADN', 'écouvillon'], nom:'Volant et levier de vitesses', ou:'interieur', vue:'Le volant gainé et le pommeau du levier ont été tenus à pleines mains par le conducteur.',
      bon:'Écouvillonner les zones de préhension (écouvillon humide puis sec) pour rechercher de l’ADN de contact', faux:['Passer de la ninhydrine sur le volant', 'Nettoyer le volant avant le prélèvement', 'Prélever au hasard sur le tableau de bord'],
      expl:'Une prise répétée laisse des cellules de peau : on écouvillonne précisément les zones tenues, en double écouvillonnage, puis on sèche et on emballe en papier. La ninhydrine sert aux supports poreux.' },
    { id:'v-retro', mots:['rétroviseur', 'poudre'], nom:'Rétroviseur intérieur', ou:'interieur', latent:true, vue:'Le rétroviseur intérieur est légèrement tourné vers le siège conducteur. À l’œil nu, rien de visible.',
      vueLatente:'Sous la lumière spécialisée, une trace digitale apparaît sur le bord du rétroviseur.',
      bon:'Révéler la trace à la poudre adaptée au pinceau, puis la relever sur un support adhésif', faux:['Remettre le rétroviseur droit pour mieux voir', 'Pulvériser de la ninhydrine sur le miroir', 'Souffler de la buée dessus et l’essuyer'],
      expl:'Le conducteur règle presque toujours le rétroviseur : c’est un endroit clé. Sur ce support lisse et sec, poudre puis relevage adhésif ; on ne le touche pas avant.' },
    { id:'v-poignee', mots:['poignée', 'portière'], nom:'Poignée extérieure de la portière', ou:'portiere', latent:true, vue:'La poignée chromée de la portière du conducteur. À l’œil nu, rien de visible.',
      vueLatente:'Sous la lumière spécialisée, des traces de doigts se dessinent sur la poignée.',
      bon:'Révéler à la poudre magnétique ou fine adaptée au chrome, puis relever sur adhésif et photographier', faux:['Ouvrir la portière par la poignée avant de traiter la trace', 'Passer la poignée à l’eau savonneuse', 'Utiliser un révélateur pour papier mouillé'],
      expl:'La poignée est le premier contact avec le véhicule. Il faut la traiter avant d’ouvrir la portière : poudre adaptée au métal chromé, relevage, photographie.' },
    { id:'v-ticket', mots:['ticket', 'péage', 'ninhydrine'], nom:'Ticket de péage sur le siège passager', ou:'interieur', latent:true, vue:'Un ticket de péage froissé est posé sur le siège passager.',
      vueLatente:'Sous la lumière spécialisée, des traces de doigts apparaissent sur le ticket.',
      bon:'L’emballer à plat dans une pochette en papier ; au laboratoire, révélation des traces et exploitation de la date, de l’heure et du lieu', faux:['Le jeter : ce n’est qu’un ticket', 'Le plier dans sa poche pour le lire plus tard', 'Le mettre dans un sachet plastique humide'],
      expl:'Le ticket porte une date, une heure et un lieu de passage, utiles à l’enquête, et des traces papillaires que le papier a absorbées : emballage à plat, révélation au DFO ou à la ninhydrine au laboratoire.' },
    { id:'v-megot', mots:['mégot', 'cendrier'], nom:'Mégot dans le cendrier', ou:'interieur', vue:'Un mégot de cigarette est écrasé dans le cendrier ; le propriétaire dit ne pas fumer.',
      bon:'Le saisir à la pince propre et le placer seul dans une enveloppe en papier pour rechercher l’ADN de la salive', faux:['Vider le cendrier dans un sac poubelle', 'Le mettre avec les autres prélèvements dans le même sachet', 'Le rallumer pour vérifier la marque'],
      expl:'Le filtre porte de la salive, donc de l’ADN. Pince propre, emballage papier individuel : le plastique et le mélange avec d’autres objets dégraderaient ou contamineraient l’échantillon.' },
    { id:'v-semelle', mots:['semelle', 'tapis', 'électrostatique'], nom:'Trace de semelle sur le tapis de sol', ou:'interieur', vue:'Une empreinte de chaussure poussiéreuse marque le tapis côté conducteur.',
      bon:'Photographier en lumière rasante avec un témoin, puis relever la trace par feuille électrostatique', faux:['Secouer le tapis pour enlever la poussière', 'Verser du plâtre liquide sur le tapis', 'Passer l’aspirateur du parking'],
      expl:'Une trace de poussière se photographie en lumière rasante puis se relève par film électrostatique ; le dessin de la semelle pourra être comparé à une chaussure saisie.' },
    { id:'v-cheveux', mots:['cheveu', 'appui-tête'], nom:'Cheveux sur l’appui-tête', ou:'interieur', vue:'Quelques cheveux sont accrochés à l’appui-tête du siège conducteur.',
      bon:'Les prélever à la pince, avec leur bulbe si possible, et les placer dans un sachet fermé et numéroté', faux:['Les souffler hors du véhicule', 'Les couper pour qu’ils tiennent dans un tube', 'Les laisser : un cheveu n’apporte rien'],
      expl:'Un cheveu arraché avec son bulbe permet une analyse ADN classique ; sans bulbe, l’ADN mitochondrial reste possible. On les prélève entiers, à la pince, dans un sachet fermé.' },
    { id:'v-numero', mots:['numéro', 'série', 'gravé'], nom:'Numéro de série meulé', ou:'capot', vue:'Sous le capot, le numéro de série frappé dans la caisse a été meulé et n’est plus lisible.',
      bon:'Photographier, puis confier la révélation du numéro effacé à un spécialiste, par attaque chimique contrôlée du métal', faux:['Repeindre la zone pour la protéger', 'Deviner le numéro à partir de la plaque d’immatriculation', 'Poncer davantage pour retrouver les chiffres'],
      expl:'La frappe à froid déforme le métal en profondeur : même meulé, le numéro peut réapparaître par une attaque chimique contrôlée réalisée au laboratoire. Il permet d’identifier le véhicule avec certitude.' }
  ],
  vues:{ ensemble:'Vue d’ensemble', portiere:'Portière du conducteur', interieur:'Habitacle', capot:'Capot', sol:'Sol' }
};

window.SCENES_PTS.incendie = {
  icone:'🔥', court:'Départ de feu',
  titre:'Départ de feu dans un local à poubelles',
  intro:'Un feu a pris dans le local à poubelles d’un immeuble. Les pompiers l’ont éteint ; le local est noirci par la suie et encore mouillé. Accident ou incendie volontaire ? Fais les constatations pour aider l’enquête à trancher.',
  regles:[
    'Attendre l’accord des pompiers : le local doit être sûr (structure, fumées, électricité coupée).',
    'Photographier les traces de combustion avant tout déblaiement : elles racontent la propagation du feu.',
    'Accélérants : prélèvements dans des contenants hermétiques, avec un échantillon témoin non brûlé.',
    'Envisager toutes les hypothèses, accidentelle comme volontaire, et chercher de quoi les vérifier.'
  ],
  traces:[
    { id:'i-foyer', mots:['foyer', 'cône', 'départ'], nom:'Traces de combustion sur le mur', ou:'mur', vue:'Sur le mur du fond, la suie dessine une forme en V qui part d’un point bas, près d’un conteneur.',
      bon:'Photographier le cône de suie en V et la zone la plus carbonisée pour situer le point de départ du feu', faux:['Lessiver le mur pour voir la peinture d’origine', 'Commencer par déblayer tout le local', 'Ignorer le mur et se concentrer sur le plafond'],
      expl:'Le feu monte et s’élargit : la pointe du V, là où la combustion est la plus profonde, indique en général le foyer. Ces traces se photographient avant tout déblaiement, car elles disparaissent vite.' },
    { id:'i-debris', mots:['débris', 'hermétique', 'accélérant'], nom:'Débris au point de départ', ou:'foyer', vue:'Au pied du V, des débris carbonisés et des restes de sacs fondus forment une couche épaisse.',
      bon:'Les prélever dans un contenant hermétique (boîte métallique neuve ou sac spécial) pour rechercher des résidus d’accélérant au laboratoire', faux:['Les mettre dans un sac poubelle ordinaire', 'Les laisser sécher au soleil avant de les emballer', 'Les emballer dans une enveloppe en papier'],
      expl:'Les résidus d’accélérant sont volatils : un contenant hermétique les retient jusqu’à l’analyse par chromatographie en phase gazeuse couplée à la spectrométrie de masse. Le papier les laisserait s’échapper.' },
    { id:'i-trainee', mots:['traînée', 'témoin', 'sol'], nom:'Traînée brûlée au sol', ou:'sol', vue:'Une bande brûlée plus sombre traverse le sol depuis la porte jusqu’au conteneur.',
      bon:'Prélever des débris de la traînée en contenant hermétique et, à part, un échantillon témoin de sol non brûlé', faux:['Prélever seulement la traînée, sans comparaison', 'Rincer le sol pour voir le dessin de la traînée', 'Mélanger tous les prélèvements dans la même boîte'],
      expl:'Une traînée peut trahir un liquide versé. L’échantillon témoin, pris ailleurs sur le même sol, permet au laboratoire de distinguer ce qui vient du sol lui-même de ce qui a été ajouté.' },
    { id:'i-jerrican', mots:['jerrican', 'bidon'], nom:'Jerrican en plastique', ou:'porte', vue:'Un jerrican à moitié fondu est posé près de la porte ; il reste un fond de liquide.',
      bon:'Le photographier, prélever le liquide restant dans un flacon hermétique, puis placer le jerrican sous scellé pour les traces et l’ADN', faux:['Le vider dans l’évier pour le transporter', 'Le sentir pour identifier le liquide', 'Le rendre au gardien de l’immeuble'],
      expl:'Le liquide restant sera comparé aux résidus du foyer ; la poignée peut porter des traces papillaires et de l’ADN. On ne sent jamais un produit inconnu et on ne vide rien.' },
    { id:'i-briquet', mots:['briquet'], nom:'Briquet au sol', ou:'sol', vue:'Un briquet jetable est tombé près de l’entrée, à l’écart des flammes.',
      bon:'Le saisir avec des gants propres, l’emballer seul pour rechercher traces papillaires et ADN au laboratoire', faux:['L’essayer pour voir s’il fonctionne encore', 'Le mettre dans sa poche', 'Le laisser : beaucoup de gens fument'],
      expl:'Un briquet abandonné près d’un départ de feu doit être traité comme un indice : sa surface lisse peut porter des traces papillaires, et la molette de l’ADN de contact.' },
    { id:'i-semelle', mots:['semelle', 'suie', 'gélatine'], nom:'Trace de semelle dans la suie', ou:'sol', vue:'Près de l’entrée, une semelle a laissé son dessin dans la suie humide.',
      bon:'Photographier avec un témoin, puis relever la trace au film gélatine', faux:['Marcher dessus pour comparer sa propre chaussure', 'L’effacer pour éviter de glisser', 'Verser de l’eau pour mieux voir le dessin'],
      expl:'Dans la suie, la trace est fragile : photographie à l’échelle puis relevage au film gélatine. Attention aux semelles des pompiers, qu’on demandera pour élimination.' },
    { id:'i-cadenas', mots:['cadenas', 'coupe'], nom:'Cadenas sectionné', ou:'porte', vue:'Le cadenas de la porte du local a été coupé net et gît sur le seuil.',
      bon:'Le placer entier sous scellé pour comparer les traces de coupe à une pince saisie', faux:['Le jeter : il est cassé', 'Le réparer pour refermer le local', 'Essayer une pince dans la coupe sur place'],
      expl:'Une effraction prouve une entrée volontaire. Les faces de coupe portent les marques des lames, comparables au laboratoire avec un outil saisi ; on ne teste jamais l’outil sur place.' },
    { id:'i-prise', mots:['multiprise', 'électrique', 'accidentel'], nom:'Multiprise près du conteneur', ou:'foyer', vue:'Une multiprise fondue est branchée sur une prise murale, près du point de départ.',
      bon:'La photographier en place et la prélever pour qu’un expert vérifie l’hypothèse d’une cause électrique', faux:['La débrancher et la jeter', 'Conclure tout de suite à un incendie volontaire', 'Conclure tout de suite à un court-circuit'],
      expl:'Il faut vérifier toutes les hypothèses : l’expert recherchera des traces de court-circuit (perles de fusion) sur les conducteurs. Écarter ou confirmer la cause électrique est aussi important que trouver un accélérant.' },
    { id:'i-vitre', mots:['vitre', 'suie'], nom:'Vitre de l’imposte couverte de suie', ou:'mur', latent:true, vue:'La petite vitre au-dessus de la porte est noire de suie. À l’œil nu, rien d’autre.',
      vueLatente:'Sous la lumière spécialisée, des traces de doigts apparaissent sous la suie.',
      bon:'Ne pas l’essuyer : démonter la vitre et l’emballer protégée pour révéler les traces au laboratoire', faux:['Essuyer la suie pour mieux voir', 'Laver la vitre au jet d’eau', 'Poudrer directement par-dessus la suie humide'],
      expl:'Des traces papillaires peuvent survivre sous la suie. Le laboratoire dispose de méthodes adaptées pour retirer la suie sans les détruire ; un essuyage sur place les effacerait.' },
    { id:'i-interrupteur', mots:['interrupteur', 'poudre'], nom:'Interrupteur de la minuterie', ou:'porte', latent:true, vue:'L’interrupteur de la lumière, à l’entrée, a été épargné par les flammes. À l’œil nu, rien de visible.',
      vueLatente:'Sous la lumière spécialisée, une trace digitale apparaît sur l’interrupteur.',
      bon:'Révéler la trace à la poudre adaptée au pinceau, puis la relever sur un support adhésif', faux:['Appuyer dessus pour rallumer la lumière', 'Le nettoyer avec un chiffon humide', 'Pulvériser de la ninhydrine sur le plastique'],
      expl:'En entrant dans un local sombre, on allume souvent la lumière : l’interrupteur est un point de contact probable. Plastique lisse et sec : poudre puis relevage adhésif.' }
  ],
  vues:{ ensemble:'Vue d’ensemble', mur:'Mur noirci', foyer:'Point de départ', porte:'Porte du local', sol:'Sol' }
};

// Scène choisie : ?s=vehicule ou ?s=incendie dans l’adresse ; sinon l’appartement.
(function(){ let s = 'appartement'; try{ const q = new URLSearchParams(location.search).get('s'); if(q && window.SCENES_PTS[q]) s = q; }catch(e){}
  window.SCENE_PTS_CHOIX = s; window.SCENE_PTS = window.SCENES_PTS[s]; })();
