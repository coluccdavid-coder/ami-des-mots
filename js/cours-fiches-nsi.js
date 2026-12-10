// Ami des mots — v10.26 / v10.27 : 📚 FICHES DE COURS DE NSI (première, terminale et cybersécurité), une par chapitre, plus une fiche méthode.
// Plus longues que les autres fiches : l'essentiel détaillé, du code Python commenté (champ « code »), un exemple corrigé,
// la méthode, les pièges, une vanne de Plumo.
(function(){
  'use strict';
  const C = window.AMI_COURS; if(!C || !C.ajouter) return;
  const f = (cles, o) => cles.forEach(k => C.ajouter('nsi/' + k, o));

  f(['nsi-t-poo'], { titre:'Structures de données et programmation objet',
    essentiel:[
      'Interface : la liste des opérations d’une structure (ce qu’on peut faire). Implémentation : la façon de la coder (comment). On peut changer l’implémentation sans changer l’interface.',
      'Type abstrait : description par les opérations, indépendamment du langage (pile, file, liste, dictionnaire, arbre, graphe).',
      'Classe : modèle qui décrit des attributs (données) et des méthodes (fonctions). Objet (instance) : un exemplaire créé à partir de la classe.',
      'Le constructeur __init__(self, …) initialise les attributs ; self désigne l’objet en cours.',
      'On accède aux attributs et aux méthodes par la notation pointée : objet.attribut, objet.methode().',
      'Encapsulation : l’utilisateur d’une classe passe par ses méthodes sans connaître sa représentation interne.',
      'Méthodes spéciales utiles : __str__ (affichage par print), __len__ (len), __eq__ (==), __lt__ (<).',
      'Une même interface (par exemple une pile) peut être implémentée avec une liste Python ou avec des maillons chaînés.',
      'Coût des opérations sur une liste Python : accès t[i] en O(1), append en O(1) en moyenne, insertion ou suppression au début en O(n).'
    ],
    code:[
      ['Une classe Pile (interface : est_vide, empiler, depiler, sommet)', 'class Pile:\n    def __init__(self):\n        self.contenu = []          # implémentation : une liste Python\n\n    def est_vide(self):\n        return self.contenu == []\n\n    def empiler(self, x):\n        self.contenu.append(x)     # O(1)\n\n    def depiler(self):\n        assert not self.est_vide(), "pile vide"\n        return self.contenu.pop()  # retire et renvoie le sommet\n\n    def sommet(self):\n        return self.contenu[-1]\n\np = Pile()\np.empiler(3)\np.empiler(7)\nprint(p.depiler())   # 7'],
      ['Une classe avec __str__', 'class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def distance_origine(self):\n        return (self.x ** 2 + self.y ** 2) ** 0.5\n\n    def __str__(self):\n        return "(" + str(self.x) + ", " + str(self.y) + ")"\n\nA = Point(3, 4)\nprint(A, A.distance_origine())   # (3, 4) 5.0']
    ],
    exemple:{ enonce:'Écrire une classe CompteBancaire avec un solde, une méthode deposer(montant) et une méthode retirer(montant) qui refuse un retrait supérieur au solde.',
      etapes:['Constructeur : def __init__(self, titulaire): self.titulaire = titulaire ; self.solde = 0.', 'def deposer(self, montant): self.solde = self.solde + montant.', 'def retirer(self, montant): if montant <= self.solde: self.solde = self.solde - montant ; return True ; sinon return False.', 'Utilisation : c = CompteBancaire("Ada") ; c.deposer(50) ; c.retirer(80) renvoie False, le solde reste 50.'] },
    methode:['Lis l’interface demandée avant d’écrire le moindre code.', 'Écris le constructeur en premier : quels attributs faut-il ?', 'Chaque méthode a self comme premier paramètre.', 'Teste avec un petit exemple et des assert.'],
    pieges:['Oublier self dans la définition ou dans self.attribut.', 'Confondre la classe (Point) et un objet (A = Point(3, 4)).', 'Écrire print dans une méthode qui doit renvoyer (return) une valeur.', 'Dépiler une pile vide sans test.'],
    vanne:'Plumo a créé une classe Hibou avec une méthode dormir(). Il l’appelle toute la journée. 🦉' });

  f(['nsi-t-lineaires'], { titre:'Listes, piles, files et dictionnaires',
    essentiel:[
      'Liste (type abstrait) : suite finie d’éléments ; opérations : construire, ajouter en tête, lire la tête, la queue, tester le vide. Implémentation possible : maillons chaînés.',
      'Pile (LIFO, dernier entré premier sorti) : empiler, dépiler, sommet, est_vide. Usages : bouton retour, annuler (Ctrl+Z), pile d’appels, parenthèses équilibrées.',
      'File (FIFO, premier entré premier sorti) : enfiler, défiler, est_vide. Usages : file d’impression, parcours en largeur, tampon.',
      'En Python, une liste fait une très bonne pile (append, pop) ; pour une file, pop(0) coûte O(n) : on utilise collections.deque ou deux piles.',
      'Liste chaînée : chaque maillon contient une valeur et une référence vers le suivant ; ajout en tête en O(1), accès au i-ème en O(i).',
      'Dictionnaire : associe des clés (immuables : nombres, chaînes, tuples) à des valeurs ; recherche, ajout, suppression en O(1) en moyenne grâce au hachage.',
      'Parcours d’un dictionnaire : for cle in d ; for v in d.values() ; for cle, v in d.items().',
      'Choisir la structure selon les opérations les plus fréquentes : c’est souvent la première question d’un exercice de bac.'
    ],
    code:[
      ['Vérifier les parenthèses avec une pile', 'def bien_parenthesee(texte):\n    pile = []\n    paires = {")": "(", "]": "[", "}": "{"}\n    for c in texte:\n        if c in "([{":\n            pile.append(c)                 # on empile chaque ouvrante\n        elif c in ")]}":\n            if pile == [] or pile.pop() != paires[c]:\n                return False               # fermante sans ouvrante assortie\n    return pile == []                      # il ne doit rien rester\n\nprint(bien_parenthesee("(a[b]c)"))   # True\nprint(bien_parenthesee("(]"))        # False'],
      ['Une file avec deux piles', 'class File:\n    def __init__(self):\n        self.entree = []\n        self.sortie = []\n\n    def enfiler(self, x):\n        self.entree.append(x)\n\n    def defiler(self):\n        if self.sortie == []:\n            while self.entree != []:          # on retourne la pile d’entrée\n                self.sortie.append(self.entree.pop())\n        return self.sortie.pop()'],
      ['Compter les mots avec un dictionnaire', 'def compter(mots):\n    d = {}\n    for m in mots:\n        if m in d:\n            d[m] = d[m] + 1\n        else:\n            d[m] = 1\n    return d\n\nprint(compter(["a", "b", "a"]))   # {\'a\': 2, \'b\': 1}']
    ],
    exemple:{ enonce:'On empile 4, 8, 15 dans une pile P, puis on dépile deux fois et on empile 16. Quel est le sommet ? Même question avec une file (enfiler/défiler).',
      etapes:['Pile : après les empilements, sommet 15. Deux dépilements retirent 15 puis 8 : reste [4].', 'On empile 16 : la pile est [4, 16], sommet 16.', 'File : après les enfilements, tête 4. Deux défilements retirent 4 puis 8 : reste [15].', 'On enfile 16 : la file est [15, 16], la tête est 15.'] },
    methode:['Dessine la structure à chaque étape (une colonne pour une pile, une ligne pour une file).', 'Repère l’opération qui doit être rapide pour choisir la structure.', 'Pour un dictionnaire, vérifie si la clé existe avant de la lire (in ou get).'],
    pieges:['Inverser LIFO et FIFO.', 'Utiliser une liste comme clé de dictionnaire (interdit : elle est modifiable).', 'Oublier qu’une affectation d[cle] = v écrase l’ancienne valeur.', 'Utiliser pop(0) dans une boucle sur une grande liste (lent).'],
    vanne:'Plumo a rangé ses souris dans une pile. La première attrapée attend toujours au fond. 🐭' });

  f(['nsi-t-arbres'], { titre:'Arbres, arbres binaires et ABR',
    essentiel:[
      'Arbre : structure hiérarchique de nœuds ; une racine, des nœuds internes, des feuilles (sans fils) ; pas de cycle.',
      'Arbre binaire : chaque nœud a un sous-arbre gauche et un sous-arbre droit, éventuellement vides.',
      'Taille = nombre de nœuds ; hauteur = longueur du plus long chemin racine-feuille (la convention est toujours donnée : racine seule de hauteur 1 ou 0).',
      'Un arbre binaire de hauteur h (racine seule = 1) a au plus 2ʰ − 1 nœuds ; donc h ≥ log₂(n + 1).',
      'Parcours en profondeur : préfixe (racine, gauche, droite), infixe (gauche, racine, droite), suffixe (gauche, droite, racine). Parcours en largeur : niveau par niveau, avec une file.',
      'Arbre binaire de recherche (ABR) : pour chaque nœud, les clés du sous-arbre gauche sont plus petites, celles du sous-arbre droit plus grandes. Le parcours infixe donne les clés triées.',
      'Recherche et insertion dans un ABR : on compare et on descend ; coût proportionnel à la hauteur, O(log n) si l’arbre est équilibré, O(n) s’il est filiforme.',
      'Presque toutes les fonctions sur les arbres sont récursives : cas de base l’arbre vide, puis appel sur les deux sous-arbres.'
    ],
    code:[
      ['Représentation et fonctions récursives', 'class Noeud:\n    def __init__(self, v, g=None, d=None):\n        self.v = v      # valeur\n        self.g = g      # sous-arbre gauche (None si vide)\n        self.d = d      # sous-arbre droit\n\ndef taille(a):\n    if a is None:\n        return 0\n    return 1 + taille(a.g) + taille(a.d)\n\ndef hauteur(a):          # convention : arbre vide 0, racine seule 1\n    if a is None:\n        return 0\n    return 1 + max(hauteur(a.g), hauteur(a.d))\n\ndef infixe(a):\n    if a is None:\n        return []\n    return infixe(a.g) + [a.v] + infixe(a.d)'],
      ['Recherche et insertion dans un ABR', 'def rechercher(a, x):\n    if a is None:\n        return False\n    if x == a.v:\n        return True\n    if x < a.v:\n        return rechercher(a.g, x)   # on élimine tout le sous-arbre droit\n    return rechercher(a.d, x)\n\ndef inserer(a, x):\n    if a is None:\n        return Noeud(x)\n    if x < a.v:\n        a.g = inserer(a.g, x)\n    else:\n        a.d = inserer(a.d, x)\n    return a']
    ],
    exemple:{ enonce:'On insère dans cet ordre 8, 3, 10, 1, 6, 14 dans un ABR vide. Donner le parcours infixe et la hauteur (racine seule = 1).',
      etapes:['8 est la racine ; 3 < 8 va à gauche ; 10 > 8 va à droite.', '1 < 8 puis 1 < 3 : fils gauche de 3 ; 6 < 8 puis 6 > 3 : fils droit de 3 ; 14 > 8 puis 14 > 10 : fils droit de 10.', 'Parcours infixe : 1, 3, 6, 8, 10, 14 (trié).', 'Hauteur : 3 (par exemple 8 → 3 → 1).'] },
    methode:['Dessine l’arbre au brouillon avant de répondre.', 'Écris le cas de base (arbre vide) en premier dans toute fonction récursive.', 'Relis la convention de hauteur donnée par l’énoncé.'],
    pieges:['Confondre préfixe, infixe et suffixe : la position de la racine donne le nom.', 'Oublier que l’ABR peut être déséquilibré (insertion de clés triées).', 'Confondre taille et hauteur.', 'Mettre une clé égale du mauvais côté si l’énoncé fixe une règle.'],
    vanne:'Plumo habite dans un arbre binaire. Il hésite toujours entre la branche gauche et la droite. 🌳' });

  f(['nsi-t-graphes'], { titre:'Graphes : représentations et parcours',
    essentiel:[
      'Graphe : sommets reliés par des arêtes (non orienté) ou des arcs (orienté). Il peut être pondéré (valeur sur chaque arête).',
      'Vocabulaire : voisins (adjacents), degré d’un sommet, chemin, cycle, graphe connexe (tout sommet atteint tout autre).',
      'Matrice d’adjacence : M[i][j] = 1 (ou le poids) si i et j sont reliés ; n² cases ; test d’une arête en O(1).',
      'Liste d’adjacence : pour chaque sommet, la liste de ses voisins (dictionnaire en Python) ; économe pour les graphes peu denses.',
      'Parcours en largeur (BFS) : avec une file ; visite les sommets par distance croissante (en nombre d’arêtes) : donne les plus courts chemins non pondérés.',
      'Parcours en profondeur (DFS) : avec une pile ou la récursivité ; sert à détecter un cycle, à tester la connexité, à trouver un chemin.',
      'On marque les sommets visités pour ne pas boucler dans les cycles.',
      'Applications : réseaux sociaux, cartes routières, routage (OSPF utilise l’algorithme de Dijkstra), web, labyrinthes.'
    ],
    code:[
      ['Liste d’adjacence et parcours en largeur', 'from collections import deque\n\nG = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A"], "D": ["B"]}\n\ndef largeur(G, depart):\n    vus = [depart]\n    file = deque([depart])\n    ordre = []\n    while file:\n        s = file.popleft()          # on défile\n        ordre.append(s)\n        for v in G[s]:\n            if v not in vus:\n                vus.append(v)\n                file.append(v)      # on enfile les voisins non vus\n    return ordre\n\nprint(largeur(G, "A"))   # [\'A\', \'B\', \'C\', \'D\']'],
      ['Parcours en profondeur récursif', 'def profondeur(G, s, vus=None):\n    if vus is None:\n        vus = []\n    vus.append(s)\n    for v in G[s]:\n        if v not in vus:\n            profondeur(G, v, vus)   # on s’enfonce avant de passer au voisin suivant\n    return vus\n\nprint(profondeur(G, "A"))   # [\'A\', \'B\', \'D\', \'C\']']
    ],
    exemple:{ enonce:'Graphe non orienté : A–B, A–C, B–D, C–D, D–E. Donner l’ordre des parcours en largeur et en profondeur depuis A (voisins dans l’ordre alphabétique) et la distance de A à E.',
      etapes:['Largeur : A ; puis ses voisins B, C ; puis le voisin non vu de B : D ; puis celui de D : E. Ordre : A, B, C, D, E.', 'Profondeur : A → B → D → C (voisin de D non vu) ; retour à D → E. Ordre : A, B, D, C, E.', 'Distance A–E : A → B → D → E, soit 3 arêtes (le BFS la donne directement).', 'Il y a un cycle A–B–D–C–A.'] },
    methode:['Écris la liste d’adjacence avant de parcourir.', 'Tiens à jour la file (ou la pile) et la liste des visités sur ton brouillon.', 'Respecte l’ordre des voisins imposé par l’énoncé.'],
    pieges:['Oublier de marquer les sommets visités.', 'Confondre graphe orienté et non orienté dans la liste d’adjacence.', 'Utiliser une pile pour un parcours en largeur.', 'Croire qu’un parcours en profondeur donne les plus courts chemins.'],
    vanne:'Plumo a cherché le plus court chemin vers la mangeoire. Parcours en largeur : 2 branches. Mais il a pris le chemin du chat. 🐈' });

  f(['nsi-t-bdd'], { titre:'Bases de données relationnelles et SQL',
    essentiel:[
      'Relation (table) : définie par son schéma, la liste de ses attributs et de leurs domaines ; chaque ligne est un enregistrement.',
      'Clé primaire : identifie chaque ligne de façon unique (souvent soulignée). Clé étrangère : référence la clé primaire d’une autre table (souvent précédée de #).',
      'Contraintes d’intégrité : de domaine (type), de relation (clé primaire unique), de référence (toute clé étrangère existe dans l’autre table).',
      'SGBD : logiciel qui stocke les données, gère les accès simultanés, la sécurité, la persistance (SQLite, PostgreSQL, MySQL).',
      'Lire : SELECT colonnes FROM table WHERE condition ORDER BY colonne ASC|DESC ; DISTINCT supprime les doublons.',
      'Agréger : COUNT(*), SUM, AVG, MIN, MAX.',
      'Joindre : SELECT … FROM A JOIN B ON A.cle_etrangere = B.cle_primaire.',
      'Modifier : INSERT INTO table (…) VALUES (…) ; UPDATE table SET attribut = valeur WHERE … ; DELETE FROM table WHERE …',
      'Toujours vérifier le WHERE d’un UPDATE ou d’un DELETE : sans lui, toutes les lignes sont touchées.',
      'Éviter la redondance : on découpe les données en plusieurs tables reliées par des clés.'
    ],
    code:[
      ['Schéma et requêtes (bibliothèque)', '-- Auteur(id, nom, naissance)\n-- Livre(id, titre, annee, #id_auteur)\n\nSELECT titre, annee FROM Livre\nWHERE annee >= 2000\nORDER BY annee DESC;\n\nSELECT COUNT(*) FROM Livre WHERE id_auteur = 3;\n\nSELECT Livre.titre, Auteur.nom\nFROM Livre JOIN Auteur ON Livre.id_auteur = Auteur.id\nWHERE Auteur.naissance < 1900;\n\nINSERT INTO Livre (id, titre, annee, id_auteur) VALUES (42, \'Dune\', 1965, 7);\nUPDATE Livre SET annee = 1966 WHERE id = 42;\nDELETE FROM Livre WHERE id = 42;'],
      ['SQL depuis Python (requête paramétrée)', 'import sqlite3\nbase = sqlite3.connect("biblio.db")\ncur = base.cursor()\nannee = 2000\ncur.execute("SELECT titre FROM Livre WHERE annee >= ?", (annee,))   # le ? protège des injections\nfor (titre,) in cur.fetchall():\n    print(titre)\nbase.close()']
    ],
    exemple:{ enonce:'Tables Eleve(id, nom, classe) et Note(#id_eleve, matiere, valeur). Écrire la requête qui donne le nom et la note des élèves en NSI, de la meilleure à la moins bonne.',
      etapes:['On a besoin des deux tables : jointure sur Note.id_eleve = Eleve.id.', 'On filtre la matière : WHERE Note.matiere = \'NSI\'.', 'On trie : ORDER BY Note.valeur DESC.', 'SELECT Eleve.nom, Note.valeur FROM Eleve JOIN Note ON Note.id_eleve = Eleve.id WHERE Note.matiere = \'NSI\' ORDER BY Note.valeur DESC;'] },
    methode:['Repère les tables qui contiennent les colonnes demandées.', 'Écris dans l’ordre : SELECT, FROM, JOIN … ON, WHERE, ORDER BY.', 'Préfixe les colonnes par le nom de la table quand il y a une jointure.', 'Relis chaque UPDATE et DELETE en cherchant le WHERE.'],
    pieges:['Oublier la condition ON de la jointure.', 'Confondre COUNT et SUM.', 'Mettre des guillemets autour d’un nombre ou en oublier autour d’un texte.', 'Supprimer une ligne encore référencée par une clé étrangère.'],
    vanne:'Plumo a lancé DELETE FROM Graines; sans WHERE. Depuis, il a très faim. 🌰' });

  f(['nsi-t-systemes'], { titre:'Architectures, systèmes d’exploitation et processus',
    essentiel:[
      'Processus : programme en cours d’exécution, avec un identifiant (PID), de la mémoire et un état.',
      'États : prêt (attend le processeur), élu (s’exécute), bloqué (attend une ressource ou une entrée-sortie) ; puis terminé.',
      'L’ordonnanceur du système d’exploitation choisit le processus élu : premier arrivé premier servi, plus court d’abord, tourniquet (quantum de temps), priorités.',
      'Sur un cœur, les processus s’exécutent en alternance très rapide (concurrence) ; sur plusieurs cœurs, en parallèle.',
      'Interblocage : des processus s’attendent mutuellement (cycle d’attente de ressources) et restent bloqués. Prévention : demander les ressources toujours dans le même ordre.',
      'Commandes Linux : ps (lister), top (en direct), kill PID (envoyer un signal), et pour les fichiers ls, cd, cp, mv, rm, chmod.',
      'Système sur puce (SoC) : processeur, mémoire, GPU, modem, contrôleurs réunis sur une puce ; petit, économe, mais non réparable composant par composant.',
      'Architecture de von Neumann : programme et données dans la même mémoire ; le processeur (unité de commande et UAL) lit, décode et exécute les instructions.'
    ],
    code:[
      ['Simuler un ordonnancement en tourniquet (quantum 2)', 'from collections import deque\n\ndef tourniquet(durees, quantum=2):\n    file = deque(durees.items())    # (nom, temps restant)\n    t, chrono = 0, []\n    while file:\n        nom, reste = file.popleft()\n        pris = min(quantum, reste)\n        t = t + pris\n        chrono.append((nom, t))\n        if reste > pris:\n            file.append((nom, reste - pris))   # repasse en fin de file\n    return chrono\n\nprint(tourniquet({"P1": 3, "P2": 2, "P3": 1}))\n# [(\'P1\', 2), (\'P2\', 4), (\'P3\', 5), (\'P1\', 6)]'],
      ['Observer les processus (terminal Linux)', '$ ps -e | head        # quelques processus et leur PID\n$ top                 # utilisation du processeur en direct (q pour quitter)\n$ kill 4242           # demande au processus 4242 de s’arrêter']
    ],
    exemple:{ enonce:'P1 tient l’imprimante et demande le scanner ; P2 tient le scanner et demande l’imprimante. Que se passe-t-il ? Comment l’éviter ?',
      etapes:['Chaque processus attend une ressource tenue par l’autre : aucun ne peut avancer.', 'On a un cycle d’attente : c’est un interblocage.', 'Prévention : imposer un ordre d’acquisition (toujours l’imprimante avant le scanner).', 'Alors P2 devrait demander l’imprimante avant le scanner : le cycle ne peut plus se former.'] },
    methode:['Pour un ordonnancement, dresse une frise temporelle unité par unité.', 'Pour un interblocage, dessine le graphe « processus → ressource attendue » et cherche un cycle.', 'Associe chaque commande Linux à son rôle.'],
    pieges:['Confondre prêt et bloqué.', 'Croire que deux processus tournent vraiment en même temps sur un seul cœur.', 'Confondre programme (fichier) et processus (exécution).'],
    vanne:'Plumo et le chat attendaient chacun que l’autre quitte la branche. Interblocage. Ils y sont encore. 🐦' });

  f(['nsi-t-reseaux'], { titre:'Routage et sécurisation des communications',
    essentiel:[
      'Un routeur transmet chaque paquet vers sa destination grâce à sa table de routage (destination, passerelle, interface, métrique).',
      'RIP : protocole à vecteur de distances ; métrique = nombre de sauts (routeurs traversés) ; au plus 15 sauts ; les routeurs échangent leurs tables avec leurs voisins.',
      'OSPF : protocole à état de liens ; chaque routeur connaît la carte du réseau et calcule les chemins de coût minimal (Dijkstra) ; coût d’une liaison souvent 10⁸ / débit en bit/s.',
      'Chiffrement symétrique : une même clé secrète pour chiffrer et déchiffrer (César, XOR, AES) ; rapide, mais il faut partager la clé.',
      'Chiffrement asymétrique : clé publique pour chiffrer, clé privée pour déchiffrer (RSA) ; pas de secret à partager, mais plus lent.',
      'HTTPS (TLS) : le navigateur vérifie le certificat du site, une clé de session est échangée grâce à l’asymétrique, puis les données sont chiffrées en symétrique.',
      'Signature numérique : on signe avec sa clé privée, chacun vérifie avec la clé publique : authenticité et intégrité.',
      'Fonction de hachage (SHA-256) : empreinte de taille fixe, non inversible ; sert à vérifier l’intégrité et à stocker les mots de passe.'
    ],
    code:[
      ['Chiffrement de César et chiffrement XOR', 'def cesar(texte, k):\n    res = ""\n    for c in texte:\n        if "A" <= c <= "Z":\n            res = res + chr((ord(c) - 65 + k) % 26 + 65)   # décalage circulaire\n        else:\n            res = res + c\n    return res\n\nprint(cesar("NSI", 3))    # QVL\nprint(cesar("QVL", -3))   # NSI : la même clé déchiffre (symétrique)\n\ndef xor(octets, cle):\n    return bytes(b ^ cle[i % len(cle)] for i, b in enumerate(octets))\n\nsecret = xor(b"bac", b"k")\nprint(xor(secret, b"k"))   # b\'bac\' : XOR deux fois avec la même clé redonne le message'],
      ['Coût OSPF d’un chemin', 'def cout(debits_mbits):\n    return sum(10**8 / (d * 10**6) for d in debits_mbits)\n\nprint(cout([100]))       # 1.0  : une liaison à 100 Mbit/s\nprint(cout([10, 10]))    # 20.0 : deux liaisons à 10 Mbit/s']
    ],
    exemple:{ enonce:'R1 peut joindre R4 directement (10 Mbit/s) ou par R2 puis R3 (deux liaisons à 1 Gbit/s puis une à 100 Mbit/s). Quel chemin choisissent RIP et OSPF (coût = 10⁸ / débit) ?',
      etapes:['RIP compte les sauts : direct = 1 saut, par R2 et R3 = 3 sauts : RIP choisit le lien direct.', 'OSPF : direct = 10⁸ / 10⁷ = 10.', 'Par R2 et R3 : 10⁸ / 10⁹ + 10⁸ / 10⁹ + 10⁸ / 10⁸ = 0,1 + 0,1 + 1 = 1,2.', 'OSPF choisit le chemin par R2 et R3, plus rapide malgré plus de sauts.'] },
    methode:['Recopie la formule de coût donnée par l’énoncé.', 'Pour chaque chemin, additionne les coûts des liaisons une par une.', 'Pour une table RIP, mets à jour avec « distance du voisin + 1 ».', 'En sécurité, précise toujours quelle clé sert à quoi.'],
    pieges:['Additionner les débits au lieu des coûts.', 'Inverser les rôles des clés publique et privée.', 'Croire que le cadenas HTTPS garantit l’honnêteté du site.', 'Confondre hachage (non réversible) et chiffrement (réversible avec la clé).'],
    vanne:'Plumo a chiffré son journal intime avec César, décalage 0. Le chat a tout lu. 📓' });

  f(['nsi-t-langages'], { titre:'Langages et programmation : récursivité, calculabilité, tests',
    essentiel:[
      'Fonction récursive : elle s’appelle elle-même ; il faut un cas de base (arrêt) et des appels sur un problème plus petit.',
      'Chaque appel est empilé dans la pile d’appels ; trop d’appels provoquent une RecursionError (limite d’environ 1 000 en Python).',
      'Un programme est aussi une donnée : un compilateur, un interpréteur ou un antivirus lisent d’autres programmes.',
      'Calculabilité : Turing (1936) montre que le problème de l’arrêt est indécidable : aucun programme ne peut dire, pour tout programme et toute entrée, s’il s’arrête.',
      'Paradigmes : impératif (instructions qui modifient l’état), fonctionnel (fonctions sans effet de bord), objet (classes et objets). Un même problème peut s’écrire dans chaque style.',
      'Modularité : découper un programme en modules et fonctions ; utiliser une API sans connaître le code interne ; documenter avec des docstrings.',
      'Mise au point : préconditions et postconditions, tests avec assert, cas limites (liste vide, un seul élément), messages d’erreur (IndexError, TypeError, KeyError…).',
      'Histoire : Ada Lovelace (XIXe siècle), Turing, von Neumann (1945), Grace Hopper (premier compilateur), naissance d’Internet et du web.'
    ],
    code:[
      ['Récursif contre itératif', 'def fact_rec(n):\n    if n == 0:              # cas de base\n        return 1\n    return n * fact_rec(n - 1)   # appel sur un problème plus petit\n\ndef fact_it(n):\n    r = 1\n    for i in range(2, n + 1):\n        r = r * i\n    return r\n\nassert fact_rec(5) == fact_it(5) == 120'],
      ['Spécifier et tester une fonction', 'def maximum(t):\n    """Renvoie le plus grand élément de t.\n    Précondition : t est une liste non vide de nombres."""\n    assert len(t) > 0, "liste vide"\n    m = t[0]\n    for x in t:\n        if x > m:\n            m = x\n    return m\n\nassert maximum([3, 9, 2]) == 9\nassert maximum([-5]) == -5        # cas limite : un seul élément\nassert maximum([-3, -1]) == -1    # cas des négatifs']
    ],
    exemple:{ enonce:'def puissance(a, n): return 1 if n == 0 else a * puissance(a, n - 1). Combien d’appels pour puissance(2, 3) ? Que vaut le résultat ?',
      etapes:['puissance(2, 3) appelle puissance(2, 2), qui appelle puissance(2, 1), qui appelle puissance(2, 0).', 'puissance(2, 0) renvoie 1 (cas de base) : 4 appels au total.', 'En remontant : 2 × 1 = 2, puis 2 × 2 = 4, puis 2 × 4 = 8.', 'Résultat : 8 = 2³.'] },
    methode:['Écris toujours le cas de base en premier.', 'Vérifie que chaque appel récursif se rapproche du cas de base.', 'Déroule les appels sur un petit exemple pour vérifier.', 'Écris au moins un test pour un cas limite.'],
    pieges:['Oublier le return devant l’appel récursif.', 'Un cas de base jamais atteint (par exemple n négatif).', 'Confondre print et return.', 'Croire qu’un programme peut tout calculer.'],
    vanne:'Plumo a écrit une fonction récursive sans cas de base. Il se demande toujours s’il dort ou s’il rêve qu’il dort. 💤' });

  f(['nsi-t-algo'], { titre:'Diviser pour régner, programmation dynamique, recherche textuelle',
    essentiel:[
      'Diviser pour régner : diviser le problème en sous-problèmes plus petits, les résoudre (souvent récursivement), combiner les solutions.',
      'Tri fusion : on coupe la liste en deux, on trie chaque moitié, on fusionne ; complexité O(n log n) dans tous les cas.',
      'Recherche dichotomique et exponentiation rapide (aⁿ en environ log₂ n multiplications) sont aussi « diviser pour régner ».',
      'Programmation dynamique : quand les sous-problèmes se répètent (se chevauchent), on mémorise leurs résultats pour ne pas les recalculer.',
      'Deux façons : de haut en bas avec mémoïsation (récursif + dictionnaire), ou de bas en haut avec un tableau rempli dans l’ordre.',
      'Exemples : Fibonacci (exponentiel en naïf, linéaire avec mémoïsation), rendu de monnaie optimal, plus longue sous-séquence commune, sac à dos.',
      'Recherche textuelle : trouver les positions d’un motif de longueur m dans un texte de longueur n ; la méthode naïve coûte O(n × m) dans le pire cas.',
      'Boyer-Moore (version Horspool) : on compare le motif de droite à gauche ; en cas de différence, une table de décalages (prétraitement du motif) permet de sauter plusieurs positions.'
    ],
    code:[
      ['Tri fusion', 'def fusion(a, b):\n    res, i, j = [], 0, 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            res.append(a[i]); i = i + 1\n        else:\n            res.append(b[j]); j = j + 1\n    return res + a[i:] + b[j:]          # on ajoute ce qui reste\n\ndef tri_fusion(t):\n    if len(t) <= 1:                     # cas de base\n        return t\n    m = len(t) // 2\n    return fusion(tri_fusion(t[:m]), tri_fusion(t[m:]))\n\nprint(tri_fusion([5, 2, 9, 1, 7]))   # [1, 2, 5, 7, 9]'],
      ['Programmation dynamique : rendu de monnaie', 'def rendu(pieces, s):\n    """Nombre minimal de pièces pour faire la somme s."""\n    nb = [0] + [float("inf")] * s      # nb[x] = meilleur nombre pour x\n    for x in range(1, s + 1):\n        for p in pieces:\n            if p <= x and nb[x - p] + 1 < nb[x]:\n                nb[x] = nb[x - p] + 1\n    return nb[s]\n\nprint(rendu([1, 3, 4], 6))   # 2  (3 + 3), là où le glouton donne 3 pièces (4 + 1 + 1)'],
      ['Fibonacci avec mémoïsation', 'memo = {0: 0, 1: 1}\ndef fib(n):\n    if n not in memo:\n        memo[n] = fib(n - 1) + fib(n - 2)   # chaque valeur n’est calculée qu’une fois\n    return memo[n]\n\nprint(fib(80))   # instantané ; la version naïve prendrait des heures'],
      ['Boyer-Moore-Horspool', 'def horspool(texte, motif):\n    m, n = len(motif), len(texte)\n    decalage = {motif[k]: m - 1 - k for k in range(m - 1)}   # prétraitement\n    positions, i = [], 0\n    while i <= n - m:\n        j = m - 1\n        while j >= 0 and texte[i + j] == motif[j]:   # de droite à gauche\n            j = j - 1\n        if j < 0:\n            positions.append(i)\n        i = i + decalage.get(texte[i + m - 1], m)     # saut\n    return positions\n\nprint(horspool("GATTACAGATTA", "ATTA"))   # [1, 8]']
    ],
    exemple:{ enonce:'Combien de multiplications faut-il pour calculer 3¹³ par exponentiation rapide ? (13 = 1101 en binaire)',
      etapes:['On calcule les carrés successifs : 3² , 3⁴ , 3⁸ : 3 multiplications.', '13 = 8 + 4 + 1, donc 3¹³ = 3⁸ × 3⁴ × 3.', 'On combine : 2 multiplications de plus.', 'Total : 5 multiplications, contre 12 avec la méthode naïve.'] },
    methode:['Repère si le problème se découpe en morceaux indépendants (diviser pour régner) ou qui se répètent (programmation dynamique).', 'Écris la relation de récurrence avant le code.', 'Pour la programmation dynamique, précise ce que contient chaque case du tableau.', 'Vérifie sur un petit exemple à la main.'],
    pieges:['Oublier le cas de base du tri fusion (liste de 0 ou 1 élément).', 'Croire que l’algorithme glouton est toujours optimal.', 'Mémoïser dans une variable qui est remise à zéro à chaque appel.', 'Confondre l’indice de début du motif et celui de fin.'],
    vanne:'Plumo a trié ses plumes par fusion. Puis il a tout fait tomber. Complexité du rangement : O(beaucoup). 🪶' });

  f(['nsi-cyber-menaces'], { titre:'Cybersécurité : menaces et bons réflexes',
    essentiel:[
      'Hameçonnage (phishing) : faux courriel, SMS ou site qui imite un organisme pour voler des identifiants ou de l’argent. Réflexe : ne pas cliquer, vérifier l’adresse, aller soi-même sur le site officiel.',
      'Logiciels malveillants : virus, ver, cheval de Troie, logiciel espion, rançongiciel (chiffre les fichiers et réclame une rançon).',
      'Ingénierie sociale : manipulation de la personne (urgence, peur, autorité) plutôt que du système.',
      'Mots de passe : longs (phrase de passe), uniques pour chaque site, rangés dans un gestionnaire ; jamais partagés.',
      'Authentification à deux facteurs : quelque chose qu’on sait (mot de passe) + quelque chose qu’on a (téléphone, clé) ou qu’on est (empreinte).',
      'Mises à jour : elles corrigent des failles connues ; il faut les installer vite.',
      'Sauvegardes : règle 3-2-1 (3 copies, 2 supports, 1 hors ligne ou hors site) : la meilleure parade aux rançongiciels.',
      'Droit : le RGPD (2018) protège les données personnelles ; la CNIL veille à son respect ; l’ANSSI protège les systèmes de l’État ; accéder sans autorisation à un système est un délit (article 323-1 du Code pénal).',
      'Victime ou témoin : prévenir un adulte, l’établissement ou l’employeur ; signaler (33700 pour les SMS, Pharos pour les contenus illicites) ; cybermalveillance.gouv.fr accompagne.'
    ],
    code:[
      ['Pourquoi la longueur compte : nombre de mots de passe possibles', 'def possibilites(alphabet, longueur):\n    return alphabet ** longueur\n\nprint(possibilites(10, 4))     # 10 000 : un code à 4 chiffres\nprint(possibilites(26, 8))     # 208 827 064 576 : 8 minuscules\nprint(possibilites(94, 12))    # environ 4,8 × 10²³ : 12 caractères variés\n\n# À un milliard d’essais par seconde, 10 000 combinaisons tombent en 10 microsecondes ;\n# 94¹² demanderait des millions d’années.']
    ],
    exemple:{ enonce:'Un élève reçoit : « Votre compte ENT sera supprimé dans 24 h, confirmez votre mot de passe ici : ent-connexion-securise.xyz ». Que faire ?',
      etapes:['Indices d’hameçonnage : urgence, menace, lien vers un domaine inconnu.', 'Ne pas cliquer et ne rien saisir.', 'Aller sur l’ENT par l’adresse habituelle pour vérifier.', 'Prévenir l’établissement et supprimer le message ; si le mot de passe a été saisi, le changer tout de suite.'] },
    methode:['Repère les signaux d’alerte : urgence, faute, adresse bizarre, demande d’identifiants.', 'Vérifie par un autre canal (site officiel, appel).', 'Applique les trois réflexes : mots de passe uniques, double authentification, sauvegardes.'],
    pieges:['Croire que le cadenas suffit à prouver qu’un site est honnête.', 'Payer une rançon en pensant récupérer ses fichiers.', 'Réutiliser le même mot de passe partout.', 'Garder le silence par honte après une erreur.'],
    vanne:'Plumo a reçu un SMS : « Votre colis de graines est bloqué ». Il n’a rien commandé. Il n’a pas cliqué. Bravo Plumo. 🦉' });

  f(['nsi-cyber-defense'], { titre:'Cybersécurité : protéger réseaux, serveurs et applications web',
    essentiel:[
      'Défense en profondeur : plusieurs couches indépendantes (pare-feu, mises à jour, droits limités, sauvegardes, surveillance, formation).',
      'Pare-feu : filtre le trafic selon des règles (ports, adresses, protocoles) ; on ferme tout ce qui n’est pas nécessaire (réduire la surface d’attaque).',
      'Moindre privilège : chaque compte et chaque programme n’a que les droits dont il a besoin (droits Linux avec chmod, comptes séparés).',
      'Mots de passe côté serveur : jamais en clair ; on stocke une empreinte d’un hachage lent et salé (bcrypt, Argon2) ; le sel rend uniques les empreintes.',
      'Injection SQL : une saisie insérée telle quelle dans une requête peut être interprétée comme du SQL. Parade : requêtes paramétrées (marqueurs ?), jamais de concaténation.',
      'XSS : du code JavaScript injecté dans une page vue par d’autres. Parade : échapper les caractères spéciaux (<, >, &, guillemets) avant d’afficher, valider les saisies.',
      'Ne jamais faire confiance aux données reçues : validation côté serveur (type, longueur, format), même si le navigateur vérifie déjà.',
      'Sessions : cookies protégés (Secure, HttpOnly), expiration, déconnexion ; HTTPS partout.',
      'Disponibilité : un déni de service (DDoS) sature un service ; on s’en protège par du filtrage, de la redondance, des services spécialisés.',
      'Éthique et loi : tester la sécurité d’un système exige l’autorisation écrite de son propriétaire ; une faille trouvée se signale de façon responsable.'
    ],
    code:[
      ['Requête paramétrée contre concaténation (Python, sqlite3)', 'import sqlite3\nbase = sqlite3.connect(":memory:")\ncur = base.cursor()\ncur.execute("CREATE TABLE Compte(nom TEXT, role TEXT)")\ncur.execute("INSERT INTO Compte VALUES (?, ?)", ("ada", "eleve"))\n\nsaisie = input("Nom : ")\n\n# À NE PAS FAIRE : la saisie devient une partie du code SQL\n# cur.execute("SELECT role FROM Compte WHERE nom = \'" + saisie + "\'")\n\n# BONNE PRATIQUE : la saisie est transmise comme une simple valeur\ncur.execute("SELECT role FROM Compte WHERE nom = ?", (saisie,))\nprint(cur.fetchall())'],
      ['Échapper une saisie avant de l’afficher dans une page', 'import html\ncommentaire = input("Commentaire : ")\npage = "<p>" + html.escape(commentaire) + "</p>"   # < devient &lt; : le navigateur affiche du texte, n’exécute rien\nprint(page)'],
      ['Stocker une empreinte salée d’un mot de passe', 'import hashlib, os\n\ndef empreinte(mdp, sel=None):\n    sel = sel or os.urandom(16)                       # sel aléatoire propre à chaque compte\n    h = hashlib.pbkdf2_hmac("sha256", mdp.encode(), sel, 200_000)   # hachage volontairement lent\n    return sel, h\n\nsel, h = empreinte("une phrase de passe longue")\nprint(empreinte("une phrase de passe longue", sel)[1] == h)   # True : on compare des empreintes']
    ],
    exemple:{ enonce:'Un site d’école stocke les mots de passe en clair et construit ses requêtes SQL en collant les saisies. Proposer trois corrections prioritaires.',
      etapes:['Mots de passe : les remplacer par des empreintes salées avec un hachage lent ; forcer le changement des mots de passe exposés.', 'Requêtes : passer à des requêtes paramétrées partout.', 'Affichage : échapper toutes les saisies avant de les afficher (contre le XSS).', 'En plus : HTTPS, mises à jour, comptes avec le moindre privilège, sauvegardes testées, journalisation.'] },
    methode:['Pour chaque menace, donne la parade technique précise.', 'Raisonne en couches : réseau, système, application, utilisateur.', 'Pense « confidentialité, intégrité, disponibilité » pour classer les risques.'],
    pieges:['Croire qu’une vérification dans le navigateur suffit.', 'Chiffrer les mots de passe avec une clé stockée à côté au lieu de les hacher.', 'Confondre pare-feu et antivirus.', 'Tester un site sans autorisation « pour voir » : c’est illégal.'],
    vanne:'Plumo a installé un pare-feu autour de son nid. Le chat cherche encore le port ouvert. 🔥' });

  // ═════════ PREMIÈRE (v10.27) ═════════
  f(['nsi-p-donnees'], { titre:'Représentation des données',
    essentiel:[
      'Base 2 : chaque chiffre (bit) vaut une puissance de 2 ; 1011₂ = 8 + 2 + 1 = 11. Base 16 : chiffres 0 à 9 puis A (10) à F (15) ; 0x2A = 2 × 16 + 10 = 42.',
      'Un octet = 8 bits = 256 valeurs (0 à 255) ; n bits codent 2ⁿ valeurs.',
      'Entiers relatifs en complément à 2 sur n bits : de −2ⁿ⁻¹ à 2ⁿ⁻¹ − 1 ; pour coder −x, on inverse les bits de x et on ajoute 1. Le bit de poids fort vaut 1 pour un négatif.',
      'Flottants (norme IEEE 754) : signe, mantisse, exposant ; valeurs approchées : 0.1 + 0.2 == 0.3 vaut False. On compare avec une tolérance.',
      'Booléens : and, or, not, xor ; tables de vérité ; les portes logiques réalisent ces opérations en électronique.',
      'Texte : ASCII (7 bits, 128 caractères, « A » = 65), Latin-1 (8 bits), Unicode (un point de code par caractère) et son encodage UTF-8 (1 à 4 octets).',
      'Python : bin(5) = \'0b101\', hex(255) = \'0xff\', int("101", 2) = 5, ord("A") = 65, chr(65) = "A".',
      'Un texte mal décodé (« Ã© » au lieu de « é ») vient d’un encodage différent à l’écriture et à la lecture.'
    ],
    code:[
      ['Conversion décimal → binaire par divisions successives', 'def en_binaire(n):\n    """Renvoie l’écriture binaire de l’entier n ≥ 0 sous forme de chaîne."""\n    if n == 0:\n        return "0"\n    bits = ""\n    while n > 0:\n        bits = str(n % 2) + bits   # le reste donne le bit, on l’ajoute à gauche\n        n = n // 2\n    return bits\n\nassert en_binaire(13) == "1101"\nassert int(en_binaire(13), 2) == 13'],
      ['Complément à 2 sur 8 bits', 'def complement_a_deux(x):\n    """Code un entier de −128 à 127 sur 8 bits."""\n    assert -128 <= x <= 127\n    if x < 0:\n        x = x + 256          # même résultat que « inverser les bits et ajouter 1 »\n    return format(x, "08b")\n\nprint(complement_a_deux(5))    # 00000101\nprint(complement_a_deux(-1))   # 11111111\nprint(complement_a_deux(-128)) # 10000000']
    ],
    exemple:{ enonce:'Coder −6 sur 8 bits en complément à 2, puis vérifier.',
      etapes:['6 en binaire sur 8 bits : 00000110.', 'On inverse tous les bits : 11111001.', 'On ajoute 1 : 11111010.', 'Vérification : 11111010 vaut 250 en non signé, et 250 − 256 = −6.'] },
    methode:['Écris les puissances de 2 (128, 64, 32, 16, 8, 4, 2, 1) au-dessus des bits.', 'Pour l’hexadécimal, regroupe les bits par 4 : 1010 1111 = AF.', 'Vérifie toujours une conversion dans l’autre sens.'],
    pieges:['Oublier d’ajouter 1 dans le complément à 2.', 'Comparer deux flottants avec ==.', 'Confondre 0x41 (hexadécimal) et 41 (décimal).', 'Croire qu’un caractère prend toujours un octet.'],
    vanne:'Plumo compte en binaire sur ses doigts : avec 10 doigts, 1024 nombres possibles. Il n’en utilise qu’un : le nombre de graines. 🪶' });

  f(['nsi-p-construits'], { titre:'Types construits et données en tables',
    essentiel:[
      'Tuple : suite non modifiable, (1, 2, 3) ; idéal pour un couple de coordonnées ou une ligne fixe.',
      'Liste (tableau) : suite modifiable, indices de 0 à len(t) − 1 ; tranches t[a:b] (b exclu) ; append, pop, insert ; listes en compréhension [f(x) for x in t if condition].',
      'Matrice : liste de listes ; m[i][j] désigne la ligne i, colonne j.',
      'Affectation et copie : b = a donne deux noms pour la même liste ; pour copier, b = list(a) ou a[:].',
      'Dictionnaire : couples clé-valeur, d["clé"], d.get("clé", défaut), in, d.items().',
      'Données en tables : un CSV contient une ligne de descripteurs puis des enregistrements ; csv.DictReader les lit en dictionnaires (valeurs de type chaîne à convertir).',
      'Opérations sur les tables : sélectionner des lignes (filtre), projeter des colonnes, trier (sorted avec key), fusionner deux tables en vérifiant les doublons et la cohérence des descripteurs.'
    ],
    code:[
      ['Lire, filtrer et trier un fichier CSV', 'import csv\n\nwith open("eleves.csv", encoding="utf-8") as f:\n    table = list(csv.DictReader(f, delimiter=";"))   # liste de dictionnaires\n\nfor ligne in table:\n    ligne["note"] = float(ligne["note"])   # les champs sont des chaînes : on convertit\n\nnsi = [d for d in table if d["option"] == "NSI"]                  # sélection\nclassement = sorted(nsi, key=lambda d: d["note"], reverse=True)   # tri décroissant\nnoms = [d["nom"] for d in classement]                             # projection\nprint(noms[:3])'],
      ['Listes : copies et compréhensions', 'a = [1, 2, 3]\nb = a          # même liste\nc = list(a)    # vraie copie\nb.append(4)\nprint(a, c)    # [1, 2, 3, 4] [1, 2, 3]\n\ncarres_pairs = [x * x for x in range(10) if x % 2 == 0]\nprint(carres_pairs)   # [0, 4, 16, 36, 64]']
    ],
    exemple:{ enonce:'Une table de films (titre, année, durée) est une liste de dictionnaires. Donner les titres des films de plus de 2 h, du plus récent au plus ancien.',
      etapes:['Sélection : longs = [f for f in films if int(f["duree"]) > 120].', 'Tri : longs_tries = sorted(longs, key=lambda f: int(f["annee"]), reverse=True).', 'Projection : [f["titre"] for f in longs_tries].', 'Penser à convertir les champs lus dans un CSV avec int().'] },
    methode:['Repère si la donnée doit être modifiable (liste) ou non (tuple).', 'Pour une table, enchaîne : convertir, sélectionner, trier, projeter.', 'Teste sur une petite table écrite à la main.'],
    pieges:['Oublier que la borne de fin d’une tranche est exclue.', 'Croire que b = a copie une liste.', 'Comparer des nombres lus dans un CSV sans les convertir ("9" > "10" est vrai !).', 'Créer une matrice avec [[0] * 3] * 3 (trois fois la même ligne).'],
    vanne:'Plumo a rangé ses amis dans un tuple. Quand il s’est fâché avec le pigeon, impossible de le retirer. 🐦' });

  f(['nsi-p-web'], { titre:'Interactions homme-machine sur le web',
    essentiel:[
      'HTML structure le contenu (balises <h1>, <p>, <a href>, <img>, <form>, <input>) ; CSS gère la présentation ; JavaScript gère le comportement dans le navigateur.',
      'Événements JavaScript : click, input, submit, keydown… ; on y associe une fonction avec addEventListener.',
      'Modèle client-serveur : le navigateur (client) envoie une requête HTTP, le serveur renvoie une réponse (code, en-têtes, contenu).',
      'Codes HTTP : 200 réussite, 301/302 redirection, 403 interdit, 404 introuvable, 500 erreur du serveur.',
      'Formulaires : GET place les paramètres dans l’URL (page?q=chat) ; POST les place dans le corps de la requête (mots de passe, données longues).',
      'Une page peut être statique ou générée par le serveur (PHP, Python) à chaque requête, à partir d’une base de données.',
      'HTTP est sans état : les cookies et les sessions gardent une information d’une requête à l’autre ; HTTPS chiffre les échanges.',
      'Les données d’un formulaire se vérifient côté serveur : ce qui se passe dans le navigateur peut être contourné.'
    ],
    code:[
      ['Une page avec un formulaire et un peu de JavaScript', '<!DOCTYPE html>\n<html lang="fr">\n<head><meta charset="utf-8"><title>Inscription</title></head>\n<body>\n  <form action="/inscription" method="post">\n    <label>Pseudo <input name="pseudo" required></label>\n    <label>Mot de passe <input type="password" name="mdp" minlength="12"></label>\n    <button>Envoyer</button>\n  </form>\n  <p id="aide"></p>\n  <script>\n    const mdp = document.querySelector("input[name=mdp]");\n    mdp.addEventListener("input", () => {           // à chaque frappe\n      document.getElementById("aide").textContent =\n        mdp.value.length < 12 ? "12 caractères au moins" : "C’est bon";\n    });\n  </script>\n</body>\n</html>'],
      ['Requête et réponse HTTP (simplifiées)', 'GET /recherche?q=chat HTTP/1.1\nHost: exemple.fr\n\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=utf-8\n\n<!DOCTYPE html> …']
    ],
    exemple:{ enonce:'Un formulaire de recherche et un formulaire de connexion : quelle méthode HTTP choisir pour chacun ?',
      etapes:['Recherche : GET, car l’URL (page?q=…) peut être partagée et mise en favori.', 'Connexion : POST, pour que le mot de passe ne soit pas dans l’URL ni dans l’historique.', 'Dans les deux cas, utiliser HTTPS pour chiffrer les échanges.', 'Le serveur vérifie toujours les données reçues.'] },
    methode:['Identifie ce qui se passe côté client et côté serveur.', 'Pour un formulaire, précise action, method et les attributs name.', 'Lis le code HTTP pour diagnostiquer une erreur.'],
    pieges:['Croire que POST chiffre les données (c’est HTTPS qui chiffre).', 'Confondre HTML (structure) et CSS (présentation).', 'Faire confiance aux vérifications JavaScript seules.'],
    vanne:'Plumo a envoyé son mot de passe en GET. Il est maintenant dans l’historique de tous les hiboux du quartier. 🦉' });

  f(['nsi-p-archi'], { titre:'Architectures matérielles, réseaux et systèmes',
    essentiel:[
      'Modèle de von Neumann : unité de commande, unité arithmétique et logique (UAL), mémoire (programme et données), entrées-sorties, reliées par des bus.',
      'Les circuits sont faits de portes logiques (ET, OU, NON, OU exclusif), elles-mêmes faites de transistors.',
      'Mémoires : registres et cache (très rapides, petits), RAM (volatile), stockage (SSD, disque : permanent).',
      'Réseau : les données sont découpées en paquets ; adresse IP (logique, IPv4 sur 4 octets), adresse MAC (carte réseau) ; DNS traduit un nom en adresse IP ; TCP fiabilise la transmission.',
      'Protocole du bit alterné : chaque message porte un bit 0 ou 1 ; l’émetteur renvoie tant qu’il n’a pas reçu l’accusé avec le bon bit.',
      'Système d’exploitation : gère le matériel, les fichiers, les processus, les utilisateurs et les droits. Linux est un système libre.',
      'Commandes : ls, cd, pwd, mkdir, cp, mv, rm, cat, chmod ; droits r (4), w (2), x (1) pour propriétaire, groupe, autres : chmod 755 = rwxr-xr-x.',
      'Capteurs (mesures) et actionneurs (actions) reliés à un microcontrôleur permettent d’interagir avec le monde physique.'
    ],
    code:[
      ['Quelques commandes dans un terminal Linux', '$ pwd                     # où suis-je ?\n/home/ada\n$ mkdir projet && cd projet\n$ ls -l\n-rw-r--r-- 1 ada eleves  512 nov. 29 notes.txt\n$ chmod 600 notes.txt     # lecture et écriture pour moi seule\n$ ls -l notes.txt\n-rw------- 1 ada eleves  512 nov. 29 notes.txt'],
      ['Simuler des portes logiques et un demi-additionneur', 'def ET(a, b): return a & b\ndef OU(a, b): return a | b\ndef XOR(a, b): return a ^ b\n\ndef demi_additionneur(a, b):\n    """Additionne deux bits : renvoie (somme, retenue)."""\n    return XOR(a, b), ET(a, b)\n\nfor a in (0, 1):\n    for b in (0, 1):\n        print(a, b, demi_additionneur(a, b))   # 1 + 1 donne somme 0, retenue 1']
    ],
    exemple:{ enonce:'Un fichier a les droits rw-r-----. Écrire ces droits en octal et donner la commande pour que le groupe puisse aussi écrire.',
      etapes:['Propriétaire rw- : 4 + 2 = 6 ; groupe r-- : 4 ; autres --- : 0. Droits actuels : 640.', 'On veut rw- pour le groupe : 6.', 'Commande : chmod 660 fichier.', 'Résultat : rw-rw----.'] },
    methode:['Pour les droits, découpe en trois blocs de trois lettres.', 'Pour un réseau, suis le trajet d’un paquet : DNS, adresse IP, routeurs, TCP.', 'Pour un circuit, dresse la table de vérité.'],
    pieges:['Confondre adresse IP et adresse MAC.', 'Croire que la RAM garde les données sans courant.', 'Lancer rm sans vérifier le dossier courant.'],
    vanne:'Plumo a fait chmod 000 sur son nid. Il dort dehors depuis. 🪺' });

  f(['nsi-p-python'], { titre:'Programmer en Python : constructions, spécification, tests',
    essentiel:[
      'Types de base : int, float, bool, str ; conversions int(), float(), str() ; opérateurs // (quotient), % (reste), ** (puissance).',
      'Instructions : affectation, if / elif / else, boucles for (nombre de tours connu) et while (condition), break.',
      'L’indentation délimite les blocs : elle fait partie de la syntaxe.',
      'Fonctions : def nom(paramètres):, return renvoie une valeur ; une fonction sans return renvoie None ; variables locales et globales.',
      'Spécification : préconditions (ce que doivent vérifier les entrées) et postconditions (ce que garantit le résultat), écrites dans une docstring.',
      'Tests : assert, jeux de tests avec cas généraux et cas limites (liste vide, un élément, valeurs négatives) ; un test ne prouve pas l’absence d’erreur.',
      'Bibliothèques : import math, random, csv… ; lire leur documentation (help).',
      'Erreurs fréquentes : SyntaxError, IndentationError, NameError, TypeError, ValueError, IndexError, ZeroDivisionError.'
    ],
    code:[
      ['Une fonction spécifiée et testée', 'def moyenne(notes):\n    """Renvoie la moyenne de la liste notes.\n    Précondition : notes est une liste non vide de nombres.\n    Postcondition : le résultat est compris entre le min et le max des notes."""\n    assert len(notes) > 0, "liste vide"\n    total = 0\n    for n in notes:\n        total = total + n\n    return total / len(notes)\n\n# jeu de tests : cas général et cas limites\nassert moyenne([10, 14]) == 12\nassert moyenne([7]) == 7\nassert moyenne([-2, 2]) == 0'],
      ['Boucle while et terminaison', 'def nombre_de_chiffres(n):\n    """n est un entier ≥ 0."""\n    c = 1\n    while n >= 10:     # n diminue à chaque tour : la boucle se termine\n        n = n // 10\n        c = c + 1\n    return c\n\nassert nombre_de_chiffres(0) == 1\nassert nombre_de_chiffres(2027) == 4']
    ],
    exemple:{ enonce:'Écrire une fonction est_bissextile(a) et la tester (une année est bissextile si elle est divisible par 4 mais pas par 100, ou si elle est divisible par 400).',
      etapes:['def est_bissextile(a): return (a % 4 == 0 and a % 100 != 0) or a % 400 == 0', 'Cas général : assert est_bissextile(2024) et assert not est_bissextile(2027).', 'Cas limites : assert not est_bissextile(1900) (divisible par 100) et assert est_bissextile(2000) (divisible par 400).', 'Les quatre tests couvrent chaque branche de la condition.'] },
    methode:['Écris la spécification avant le code.', 'Prévois au moins un test par cas limite.', 'Trace l’exécution à la main avec un tableau des variables.'],
    pieges:['Confondre = (affectation) et == (comparaison).', 'Oublier que range(n) s’arrête à n − 1.', 'Écrire print au lieu de return.', 'Une boucle while dont la condition ne devient jamais fausse.'],
    vanne:'Plumo a écrit while True: manger(). Il a fallu le débrancher. 🍪' });

  f(['nsi-p-algo'], { titre:'Algorithmique de première',
    essentiel:[
      'Parcours séquentiel : recherche d’une valeur, d’un maximum, calcul d’une moyenne ; coût linéaire O(n).',
      'Recherche dichotomique dans une liste triée : on compare au milieu et on garde la bonne moitié ; coût O(log n) (environ 10 comparaisons pour 1 000 éléments, 20 pour un million).',
      'Tri par sélection : on place le minimum de la partie non triée au début de celle-ci ; O(n²) dans tous les cas.',
      'Tri par insertion : on insère chaque élément à sa place dans la partie déjà triée ; O(n²) dans le pire cas, O(n) si la liste est déjà triée.',
      'Correction : un invariant de boucle (« la partie gauche est triée ») prouve que l’algorithme fait ce qu’on veut ; terminaison : un variant entier qui décroît (largeur de l’intervalle en dichotomie).',
      'Algorithmes gloutons : choix localement optimal à chaque étape (rendu de monnaie, sac à dos) ; rapides mais pas toujours optimaux.',
      'k plus proches voisins : on classe une donnée selon la classe majoritaire de ses k voisins les plus proches, pour une distance choisie ; premier exemple d’apprentissage automatique.'
    ],
    code:[
      ['Recherche dichotomique', 'def dichotomie(t, x):\n    """t est une liste triée ; renvoie un indice de x dans t, ou None."""\n    g, d = 0, len(t) - 1\n    while g <= d:                # variant : d − g diminue à chaque tour\n        m = (g + d) // 2\n        if t[m] == x:\n            return m\n        if t[m] < x:\n            g = m + 1            # x ne peut être qu’à droite\n        else:\n            d = m - 1\n    return None\n\nassert dichotomie([2, 5, 8, 13, 21], 13) == 3\nassert dichotomie([2, 5, 8], 4) is None'],
      ['Tri par insertion', 'def tri_insertion(t):\n    for i in range(1, len(t)):\n        x = t[i]\n        j = i\n        while j > 0 and t[j - 1] > x:   # invariant : t[0:i] est trié\n            t[j] = t[j - 1]               # on décale vers la droite\n            j = j - 1\n        t[j] = x\n    return t\n\nassert tri_insertion([5, 2, 9, 1]) == [1, 2, 5, 9]'],
      ['Rendu de monnaie glouton et k plus proches voisins', 'def rendu_glouton(s, pieces=(500, 200, 100, 50, 20, 10, 5, 2, 1)):\n    rendu = []\n    for p in pieces:            # de la plus grande à la plus petite\n        while s >= p:\n            rendu.append(p)\n            s = s - p\n    return rendu\n\nprint(rendu_glouton(8))   # [5, 2, 1]\n\ndef knn(donnees, point, k):\n    """donnees : liste de ((x, y), classe)."""\n    d2 = lambda a, b: (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2\n    voisins = sorted(donnees, key=lambda e: d2(e[0], point))[:k]\n    classes = [c for _, c in voisins]\n    return max(set(classes), key=classes.count)   # classe majoritaire']
    ],
    exemple:{ enonce:'Dérouler le tri par sélection sur [7, 3, 9, 1].',
      etapes:['Tour 1 : minimum 1, échangé avec 7 : [1, 3, 9, 7].', 'Tour 2 : minimum de [3, 9, 7] est 3, déjà en place : [1, 3, 9, 7].', 'Tour 3 : minimum de [9, 7] est 7, échangé avec 9 : [1, 3, 7, 9].', 'Liste triée après 3 tours et 3 + 2 + 1 = 6 comparaisons.'] },
    methode:['Déroule l’algorithme sur un petit exemple avec un tableau des variables.', 'Formule l’invariant en une phrase.', 'Compte les comparaisons pour estimer la complexité.'],
    pieges:['Utiliser la dichotomie sur une liste non triée.', 'Oublier le cas « élément absent » qui doit renvoyer None (ou −1).', 'Croire que le glouton est toujours optimal.', 'Choisir k pair dans les k plus proches voisins avec deux classes (risque d’égalité).'],
    vanne:'Plumo a cherché sa graine préférée par dichotomie dans un tas non trié. Il cherche encore. 🌰' });

  f(['nsi-1re', 'nsi-tle', 'cours-nsi'], { titre:'Méthode de l’épreuve de NSI (bac 2027)',
    essentiel:[
      'Partie écrite : 3 h 30, trois exercices indépendants, sur 20, coefficient 0,75 de la note de spécialité.',
      'Partie pratique : 1 h sur ordinateur, sur 20, coefficient 0,25 : programmer à partir d’un document fourni.',
      'Tout le programme de terminale peut être évalué ; les notions de première sont supposées connues.',
      'Les exercices mêlent souvent plusieurs thèmes : structures de données + POO, SQL + Python, réseaux + sécurité, graphes + algorithmique.',
      'Le code Python s’écrit à la main sur la copie : l’indentation doit être visible et cohérente.'
    ],
    code:[
      ['Réponse type à « écrire une fonction »', 'def nombre_occurrences(t, x):\n    """Renvoie le nombre de fois où x apparaît dans la liste t."""\n    n = 0\n    for e in t:          # parcours de toute la liste\n        if e == x:\n            n = n + 1\n    return n             # return, pas print\n\nassert nombre_occurrences([1, 2, 1], 1) == 2']
    ],
    exemple:{ enonce:'Comment gérer 3 h 30 pour trois exercices ?',
      etapes:['10 minutes : lire les trois exercices et repérer les questions faciles.', 'Environ 1 h par exercice, en traitant d’abord les questions de cours et de lecture de code.', 'Laisser une case vide plutôt que bloquer : les questions sont souvent indépendantes.', '10 minutes pour relire le code (indentation, return, noms de variables).'] },
    methode:['Recopie le nom des fonctions et des paramètres exactement comme dans l’énoncé.', 'Commente brièvement les étapes importantes.', 'Justifie les complexités et les choix de structures.'],
    pieges:['Écrire print au lieu de return.', 'Oublier les deux-points ou l’indentation.', 'Réinventer une fonction déjà donnée par l’énoncé au lieu de l’utiliser.'],
    vanne:'Plumo a fini l’épreuve en 1 h. Il avait juste oublié de tourner la page. 📄' });

  // v13.67 : fiches des cinq chapitres de 1re ajoutés.
  f(['nsi-p-histoire'], { titre:'Histoire de l’informatique',
    essentiel:['Calcul mécanique : Pascaline (1642), métier Jacquard à cartes perforées (1801), machine analytique de Babbage, programme d’Ada Lovelace (1843).', 'Théorie : machine de Turing (1936) ; architecture de von Neumann (1945) : programme et données dans la même mémoire.', 'Électronique : ENIAC (1945), transistor (1947), circuit intégré (1958), microprocesseur Intel 4004 (1971), loi de Moore.', 'Réseaux : ARPANET (1969), TCP/IP (1983), web de Tim Berners-Lee au CERN (1989-1990).', 'Langages et systèmes : Fortran (1957), C et Unix (années 1970), Linux et Python (1991).'],
    exemple:{ enonce:'Range dans l’ordre : web, transistor, machine de Turing, microprocesseur.', etapes:['Machine de Turing : 1936, un modèle théorique.', 'Transistor : 1947, aux laboratoires Bell.', 'Microprocesseur : 1971, Intel 4004.', 'Web : 1989-1990, au CERN.'] },
    methode:['Associer chaque invention à une date, une personne et un problème résolu.', 'Distinguer le matériel, les langages et les réseaux.', 'Relier l’histoire aux notions du programme (binaire, architecture, protocoles).'],
    pieges:['Confondre Internet (le réseau) et le web (un service).', 'Croire que l’ordinateur a un seul inventeur.', 'Oublier le rôle des femmes : Ada Lovelace, Grace Hopper, Margaret Hamilton.'],
    vanne:'Plumo voulait télécharger la machine de Babbage. Elle pesait plusieurs tonnes et n’existait qu’en plans. 📜' });

  f(['nsi-p-reseaux'], { titre:'Réseaux : couches, adresses et protocoles',
    essentiel:['Modèle TCP/IP en couches : accès réseau, Internet (IP), transport (TCP ou UDP), application (HTTP, DNS…) ; chaque couche encapsule les données.', 'Adresse IPv4 : 4 octets ; le masque (/24) sépare la partie réseau et la partie machine.', 'Le commutateur relie les machines d’un réseau local ; le routeur relie des réseaux et choisit le chemin.', 'TCP : connexion, accusés de réception, retransmission ; UDP : plus rapide, sans garantie.', 'Protocole du bit alterné : un bit 0/1 permet de repérer un message reçu en double.'],
    exemple:{ enonce:'Une machine a l’adresse 192.168.1.37/24. Adresse du réseau et nombre de machines possibles ?', etapes:['/24 : les 3 premiers octets désignent le réseau.', 'Adresse du réseau : 192.168.1.0.', 'Il reste 8 bits pour les machines : 2⁸ = 256 adresses.', 'On retire l’adresse du réseau et celle de diffusion : 254 machines.'] },
    code:[['Repérer la partie réseau d’une adresse /24', 'ip = "192.168.1.37"\noctets = ip.split(".")          # [\'192\', \'168\', \'1\', \'37\']\nreseau = ".".join(octets[:3]) + ".0"\nprint(reseau)                   # 192.168.1.0']],
    methode:['Situer chaque protocole dans sa couche.', 'Convertir les adresses en binaire pour appliquer un masque.', 'Dérouler le bit alterné pas à pas, avec une perte de message ou d’accusé.'],
    pieges:['Confondre adresse IP (logique) et adresse MAC (carte réseau).', 'Oublier les deux adresses réservées d’un réseau.', 'Croire qu’UDP garantit l’arrivée des données.'],
    vanne:'Plumo a envoyé un paquet sans accusé de réception. Il attend encore. Le paquet aussi. 📦' });

  f(['nsi-p-systemes'], { titre:'Systèmes d’exploitation et ligne de commande',
    essentiel:['Le système d’exploitation gère le processeur, la mémoire, les fichiers, les périphériques, les utilisateurs et les processus.', 'Arborescence : chemin absolu (depuis /) ou relatif (depuis le dossier courant ; . et ..).', 'Commandes : pwd, ls, cd, mkdir, touch, cp, mv, rm, cat, man ; redirection > et tube |.', 'Droits r, w, x pour propriétaire, groupe et autres ; chmod 755 = rwxr-xr-x ; root et sudo pour l’administration.', 'Un processus est un programme en cours d’exécution ; l’ordonnanceur partage le processeur.'],
    exemple:{ enonce:'Depuis /home/lea, comment copier cours/nsi.txt dans le dossier sauvegarde, puis l’empêcher d’être lu par les autres ?', etapes:['cp cours/nsi.txt sauvegarde/ : chemin relatif depuis /home/lea.', 'cd sauvegarde pour entrer dans le dossier.', 'chmod 640 nsi.txt : rw- pour Léa, r-- pour le groupe, rien pour les autres.', 'ls -l pour vérifier : -rw-r----- … nsi.txt.'] },
    code:[['Une petite session dans un terminal', '$ pwd\n/home/lea\n$ mkdir sauvegarde\n$ cp cours/nsi.txt sauvegarde/\n$ ls sauvegarde | wc -l      # compte les fichiers\n1\n$ chmod 640 sauvegarde/nsi.txt']],
    methode:['Toujours savoir où l’on est (pwd) avant une commande qui modifie.', 'Lire les droits par groupes de trois : propriétaire, groupe, autres.', 'Consulter le manuel (man) plutôt que deviner une option.'],
    pieges:['Utiliser rm sans vérifier : il n’y a pas de corbeille.', 'Confondre chemin absolu et chemin relatif.', 'Travailler en root au quotidien.'],
    vanne:'Plumo a écrit cd .. vingt fois de suite. Il s’est retrouvé à la racine, avec une très belle vue. 🌳' });

  f(['nsi-p-tables'], { titre:'Traitement de données en tables',
    essentiel:['Une table est une liste d’enregistrements ; en Python, souvent une liste de dictionnaires dont les clés sont les descripteurs.', 'Un fichier CSV stocke une table en texte : une ligne par enregistrement, un séparateur entre les valeurs, l’en-tête en première ligne.', 'Les valeurs lues sont des chaînes : il faut les convertir (int, float).', 'Opérations : sélection de lignes, projection sur des colonnes, tri (sorted avec key), fusion par une clé commune.', 'Qualité des données : doublons, valeurs manquantes, encodage UTF-8, données personnelles et RGPD.'],
    exemple:{ enonce:'Table d’élèves (nom, ville, note). Moyenne des notes des élèves de Lyon ?', etapes:['Sélection : lyon = [e for e in table if e["ville"] == "Lyon"].', 'Conversion si besoin : float(e["note"]).', 'Somme : s = sum(float(e["note"]) for e in lyon).', 'Moyenne : s / len(lyon), après avoir vérifié que lyon n’est pas vide.'] },
    code:[['Lire, filtrer et trier un CSV', 'import csv\nwith open("eleves.csv", encoding="utf-8") as f:\n    table = list(csv.DictReader(f, delimiter=";"))\nfor e in table:\n    e["note"] = float(e["note"])          # conversion\nlyon = [e for e in table if e["ville"] == "Lyon"]\nclassement = sorted(lyon, key=lambda e: e["note"], reverse=True)']],
    methode:['Regarder l’en-tête et le séparateur avant d’écrire le code.', 'Convertir les colonnes numériques dès la lecture.', 'Vérifier les doublons et les valeurs manquantes avant de calculer.'],
    pieges:['Comparer des nombres restés en chaînes ("10" < "9").', 'Diviser par la longueur d’une table vide.', 'Fusionner deux tables sans clé commune fiable.'],
    vanne:'Plumo a trié sa table par ordre de préférence. Le gâteau au chocolat est arrivé premier, à l’unanimité de Plumo. 🍫' });

  f(['nsi-p-mise-au-point'], { titre:'Mise au point des programmes',
    essentiel:['Spécifier une fonction : ce qu’elle reçoit (préconditions), ce qu’elle renvoie (postconditions), dans une docstring.', 'assert vérifie une condition et arrête le programme si elle est fausse.', 'Erreurs fréquentes : SyntaxError, NameError, TypeError, IndexError, ZeroDivisionError, ValueError.', 'Tester avec des cas ordinaires et des cas limites (liste vide, zéro, un seul élément).', 'Effets de bord : une fonction peut modifier une liste reçue en paramètre ; une fonction sans return renvoie None.'],
    exemple:{ enonce:'La fonction moyenne(l) plante sur une liste vide. Comment la mettre au point ?', etapes:['Lire l’erreur : ZeroDivisionError, division par len(l) = 0.', 'Préciser la précondition dans la docstring : l non vide.', 'Ajouter assert len(l) > 0, "liste vide".', 'Écrire des tests : moyenne([10, 20]) == 15, moyenne([7]) == 7.'] },
    code:[['Une fonction spécifiée et testée', 'def moyenne(l):\n    """Renvoie la moyenne de la liste de nombres l (non vide)."""\n    assert len(l) > 0, "la liste ne doit pas être vide"\n    return sum(l) / len(l)\n\nassert moyenne([10, 20]) == 15\nassert moyenne([7]) == 7\nassert abs(moyenne([0.1, 0.2]) - 0.15) < 1e-9']],
    methode:['Lire le message d’erreur jusqu’au bout : il donne le type et la ligne.', 'Afficher les valeurs intermédiaires pour localiser le problème.', 'Corriger une seule chose à la fois, puis relancer les tests.'],
    pieges:['Confondre print et return.', 'Comparer deux flottants avec ==.', 'Oublier qu’une boucle while doit faire évoluer sa condition.'],
    vanne:'Plumo a écrit assert plumo == "parfait". Python s’est arrêté net, sans un mot de plus. 🐍' });
})();
