// Programme alimentaire Objectif 90 : bibliothèque de repas et conseils.
window.REPAS = {
 "target": [
  1900,
  2100
 ],
 "slots": {
  "breakfast": "Petit déjeuner",
  "snack": "Collation",
  "lunch": "Déjeuner",
  "dinner": "Dîner"
 },
 "slotOrder": [
  "breakfast",
  "lunch",
  "snack",
  "dinner"
 ],
 "ing": {
  "poulet": {
   "n": "Blanc de poulet (cru)",
   "cat": "Viandes, poissons, œufs",
   "buy": 1.35,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "dinde": {
   "n": "Blanc de dinde (cru)",
   "cat": "Viandes, poissons, œufs",
   "buy": 1.33,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "boeuf": {
   "n": "Steak haché 5 % (cru)",
   "cat": "Viandes, poissons, œufs",
   "buy": 1.25,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "porc": {
   "n": "Filet de porc (cru)",
   "cat": "Viandes, poissons, œufs",
   "buy": 1.3,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "jambon": {
   "n": "Jambon blanc",
   "cat": "Viandes, poissons, œufs",
   "buy": 1.0,
   "u": "pc",
   "pg": 45,
   "pn": "tranche de jambon blanc",
   "pp": "tranches de jambon blanc",
   "pw": "tranches",
   "su": "g"
  },
  "cabillaud": {
   "n": "Cabillaud (cru)",
   "cat": "Viandes, poissons, œufs",
   "buy": 1.25,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "saumon": {
   "n": "Saumon (cru)",
   "cat": "Viandes, poissons, œufs",
   "buy": 1.25,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "thon": {
   "n": "Thon au naturel (boîte)",
   "cat": "Viandes, poissons, œufs",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "crevettes": {
   "n": "Crevettes cuites décortiquées",
   "cat": "Viandes, poissons, œufs",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "oeuf": {
   "n": "Œufs",
   "cat": "Viandes, poissons, œufs",
   "buy": 1.0,
   "u": "pc",
   "pg": 60,
   "pn": "œuf",
   "pp": "œufs",
   "pw": "",
   "su": "g"
  },
  "tofu": {
   "n": "Tofu ferme",
   "cat": "Viandes, poissons, œufs",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "lentilles": {
   "n": "Lentilles vertes (poids sec)",
   "cat": "Féculents et légumineuses",
   "buy": 0.4,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "pois_chiches": {
   "n": "Pois chiches en boîte",
   "cat": "Féculents et légumineuses",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "quinoa": {
   "n": "Quinoa (poids sec)",
   "cat": "Féculents et légumineuses",
   "buy": 0.35,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "riz": {
   "n": "Riz complet (poids sec)",
   "cat": "Féculents et légumineuses",
   "buy": 0.4,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "pates": {
   "n": "Pâtes complètes (poids sec)",
   "cat": "Féculents et légumineuses",
   "buy": 0.4,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "pdt": {
   "n": "Pommes de terre",
   "cat": "Féculents et légumineuses",
   "buy": 1.1,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "patate_douce": {
   "n": "Patate douce",
   "cat": "Féculents et légumineuses",
   "buy": 1.15,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "pain": {
   "n": "Pain complet",
   "cat": "Féculents et légumineuses",
   "buy": 1.0,
   "u": "pc",
   "pg": 35,
   "pn": "tranche de pain complet",
   "pp": "tranches de pain complet",
   "pw": "tranches",
   "su": "g"
  },
  "flocons": {
   "n": "Flocons d'avoine",
   "cat": "Féculents et légumineuses",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "courgette": {
   "n": "Courgettes",
   "cat": "Fruits et légumes",
   "buy": 1.15,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "tomate": {
   "n": "Tomates",
   "cat": "Fruits et légumes",
   "buy": 1.1,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "salade": {
   "n": "Salade verte",
   "cat": "Fruits et légumes",
   "buy": 1.2,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "concombre": {
   "n": "Concombre",
   "cat": "Fruits et légumes",
   "buy": 1.1,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "carotte": {
   "n": "Carottes",
   "cat": "Fruits et légumes",
   "buy": 1.15,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "poivron": {
   "n": "Poivrons",
   "cat": "Fruits et légumes",
   "buy": 1.2,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "brocoli": {
   "n": "Brocoli",
   "cat": "Fruits et légumes",
   "buy": 1.2,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "haricots_verts": {
   "n": "Haricots verts",
   "cat": "Fruits et légumes",
   "buy": 1.1,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "epinards": {
   "n": "Épinards",
   "cat": "Fruits et légumes",
   "buy": 1.1,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "champignons": {
   "n": "Champignons de Paris",
   "cat": "Fruits et légumes",
   "buy": 1.1,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "aubergine": {
   "n": "Aubergines",
   "cat": "Fruits et légumes",
   "buy": 1.1,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "oignon": {
   "n": "Oignons",
   "cat": "Fruits et légumes",
   "buy": 1.1,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "soupe": {
   "n": "Légumes pour soupe (poireaux, carottes, courgettes…)",
   "cat": "Fruits et légumes",
   "buy": 0.8,
   "u": "ml",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "pomme": {
   "n": "Pommes",
   "cat": "Fruits et légumes",
   "buy": 1.1,
   "u": "pc",
   "pg": 150,
   "pn": "pomme",
   "pp": "pommes",
   "pw": "",
   "su": "g"
  },
  "poire": {
   "n": "Poires",
   "cat": "Fruits et légumes",
   "buy": 1.1,
   "u": "pc",
   "pg": 150,
   "pn": "poire",
   "pp": "poires",
   "pw": "",
   "su": "g"
  },
  "banane": {
   "n": "Bananes",
   "cat": "Fruits et légumes",
   "buy": 1.0,
   "u": "pc",
   "pg": 120,
   "pn": "banane",
   "pp": "bananes",
   "pw": "",
   "su": "g"
  },
  "orange": {
   "n": "Oranges",
   "cat": "Fruits et légumes",
   "buy": 1.0,
   "u": "pc",
   "pg": 150,
   "pn": "orange",
   "pp": "oranges",
   "pw": "",
   "su": "g"
  },
  "kiwi": {
   "n": "Kiwis",
   "cat": "Fruits et légumes",
   "buy": 1.0,
   "u": "pc",
   "pg": 80,
   "pn": "kiwi",
   "pp": "kiwis",
   "pw": "",
   "su": "g"
  },
  "clementine": {
   "n": "Clémentines",
   "cat": "Fruits et légumes",
   "buy": 1.0,
   "u": "pc",
   "pg": 70,
   "pn": "clémentine",
   "pp": "clémentines",
   "pw": "",
   "su": "g"
  },
  "fruits_rouges": {
   "n": "Fruits rouges (frais ou surgelés)",
   "cat": "Fruits et légumes",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "avocat": {
   "n": "Avocats",
   "cat": "Fruits et légumes",
   "buy": 1.3,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "yaourt": {
   "n": "Yaourts nature",
   "cat": "Produits laitiers",
   "buy": 1.0,
   "u": "pc",
   "pg": 125,
   "pn": "yaourt nature",
   "pp": "yaourts nature",
   "pw": "",
   "su": "g"
  },
  "fromage_blanc": {
   "n": "Fromage blanc 0 %",
   "cat": "Produits laitiers",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "skyr": {
   "n": "Skyr nature",
   "cat": "Produits laitiers",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "lait": {
   "n": "Lait demi-écrémé",
   "cat": "Produits laitiers",
   "buy": 1.0,
   "u": "ml",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "ml"
  },
  "emmental": {
   "n": "Emmental",
   "cat": "Produits laitiers",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "feta": {
   "n": "Feta",
   "cat": "Produits laitiers",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "chevre": {
   "n": "Fromage de chèvre frais",
   "cat": "Produits laitiers",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "parmesan": {
   "n": "Parmesan",
   "cat": "Produits laitiers",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "creme": {
   "n": "Crème légère",
   "cat": "Produits laitiers",
   "buy": 1.0,
   "u": "sp",
   "pg": 15,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "beurre": {
   "n": "Beurre",
   "cat": "Produits laitiers",
   "buy": 1.0,
   "u": "sp",
   "pg": 5,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "huile": {
   "n": "Huile d'olive",
   "cat": "Épicerie",
   "buy": 1.0,
   "u": "sp",
   "pg": 10,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "ml"
  },
  "miel": {
   "n": "Miel",
   "cat": "Épicerie",
   "buy": 1.0,
   "u": "sp",
   "pg": 7,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "amandes": {
   "n": "Amandes nature",
   "cat": "Épicerie",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "noix": {
   "n": "Noix",
   "cat": "Épicerie",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "chocolat": {
   "n": "Chocolat noir 70 %",
   "cat": "Épicerie",
   "buy": 1.0,
   "u": "car",
   "pg": 10,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  },
  "houmous": {
   "n": "Houmous",
   "cat": "Épicerie",
   "buy": 1.0,
   "u": "g",
   "pg": 0,
   "pn": "",
   "pp": "",
   "pw": "",
   "su": "g"
  }
 },
 "meals": {
  "b1": {
   "id": "b1",
   "slot": "breakfast",
   "title": "Skyr, flocons d'avoine et fruits rouges",
   "tag": "",
   "items": [
    {
     "k": "skyr",
     "g": 200,
     "t": "200 g de skyr nature"
    },
    {
     "k": "flocons",
     "g": 40,
     "t": "40 g de flocons d'avoine"
    },
    {
     "k": "fruits_rouges",
     "g": 100,
     "t": "100 g de fruits rouges (frais ou surgelés)"
    },
    {
     "k": "amandes",
     "g": 15,
     "t": "15 g d'amandes"
    },
    {
     "k": "miel",
     "g": 7,
     "t": "1 c. à café de miel"
    }
   ],
   "kcal": 428,
   "prot": 31,
   "time": 5,
   "steps": [
    "Verser le skyr dans un bol et mélanger avec les flocons d'avoine.",
    "Ajouter les fruits rouges, les amandes grossièrement concassées et le miel.",
    "Pour gagner du temps, préparer le bol la veille : les flocons ramollissent au frais."
   ],
   "alts": [
    "Skyr : fromage blanc 0 % ou yaourt grec nature, même poids.",
    "Fruits rouges : 1 pomme ou 1 poire coupée en dés.",
    "Amandes : noix ou noisettes, même poids."
   ]
  },
  "b2": {
   "id": "b2",
   "slot": "breakfast",
   "title": "Œufs brouillés, pain complet et tomate",
   "tag": "",
   "items": [
    {
     "k": "oeuf",
     "g": 120,
     "t": "2 œufs"
    },
    {
     "k": "pain",
     "g": 70,
     "t": "2 tranches de pain complet"
    },
    {
     "k": "tomate",
     "g": 100,
     "t": "100 g de tomates"
    },
    {
     "k": "kiwi",
     "g": 80,
     "t": "1 kiwi"
    },
    {
     "k": "beurre",
     "g": 5,
     "t": "1 c. à café de beurre"
    }
   ],
   "kcal": 454,
   "prot": 23,
   "time": 10,
   "steps": [
    "Faire fondre le beurre dans une poêle antiadhésive à feu doux.",
    "Verser les œufs battus avec une pincée de sel et de poivre, remuer 2 à 3 minutes pour garder une texture crémeuse.",
    "Servir avec le pain complet grillé, la tomate en rondelles et le kiwi."
   ],
   "alts": [
    "Œufs : 1 œuf et 60 g de jambon blanc.",
    "Pain complet : même poids de pain aux céréales.",
    "Kiwi : 1 clémentine."
   ]
  },
  "b3": {
   "id": "b3",
   "slot": "breakfast",
   "title": "Porridge pomme-cannelle aux noix",
   "tag": "",
   "items": [
    {
     "k": "flocons",
     "g": 50,
     "t": "50 g de flocons d'avoine"
    },
    {
     "k": "lait",
     "g": 200,
     "t": "200 ml de lait demi-écrémé"
    },
    {
     "k": "pomme",
     "g": 150,
     "t": "1 pomme"
    },
    {
     "k": "noix",
     "g": 15,
     "t": "15 g de noix"
    }
   ],
   "kcal": 452,
   "prot": 16,
   "time": 10,
   "steps": [
    "Chauffer le lait avec les flocons d'avoine à feu doux 4 à 5 minutes, en remuant.",
    "Ajouter la pomme coupée en petits dés et la cannelle, cuire 2 minutes de plus.",
    "Verser dans un bol et parsemer de noix concassées."
   ],
   "alts": [
    "Lait : boisson d'avoine ou d'amande non sucrée, même quantité.",
    "Pomme : poire ou ½ banane.",
    "Noix : amandes effilées."
   ]
  },
  "b4": {
   "id": "b4",
   "slot": "breakfast",
   "title": "Fromage blanc, poire, noix et flocons",
   "tag": "",
   "items": [
    {
     "k": "fromage_blanc",
     "g": 200,
     "t": "200 g de fromage blanc 0 %"
    },
    {
     "k": "poire",
     "g": 150,
     "t": "1 poire"
    },
    {
     "k": "noix",
     "g": 15,
     "t": "15 g de noix"
    },
    {
     "k": "flocons",
     "g": 40,
     "t": "40 g de flocons d'avoine"
    },
    {
     "k": "miel",
     "g": 7,
     "t": "1 c. à café de miel"
    }
   ],
   "kcal": 441,
   "prot": 24,
   "time": 5,
   "steps": [
    "Mettre le fromage blanc dans un bol.",
    "Ajouter la poire en dés, les flocons d'avoine, les noix et le miel.",
    "Mélanger légèrement et servir."
   ],
   "alts": [
    "Fromage blanc : skyr, même poids.",
    "Poire : pomme ou fruits rouges.",
    "Flocons : 1 tranche de pain complet."
   ]
  },
  "b5": {
   "id": "b5",
   "slot": "breakfast",
   "title": "Tartines d'avocat et œufs",
   "tag": "",
   "items": [
    {
     "k": "pain",
     "g": 70,
     "t": "2 tranches de pain complet"
    },
    {
     "k": "avocat",
     "g": 50,
     "t": "50 g d'avocat"
    },
    {
     "k": "oeuf",
     "g": 120,
     "t": "2 œufs"
    },
    {
     "k": "tomate",
     "g": 100,
     "t": "100 g de tomates"
    }
   ],
   "kcal": 453,
   "prot": 23,
   "time": 10,
   "steps": [
    "Faire cuire les œufs à la coque ou au plat, sans matière grasse dans une poêle antiadhésive.",
    "Écraser l'avocat à la fourchette avec un peu de citron, sel et poivre.",
    "Tartiner le pain grillé, poser les œufs et servir avec la tomate."
   ],
   "alts": [
    "Avocat : 1 c. à soupe de houmous.",
    "Œufs : 100 g de saumon fumé.",
    "Pain complet : pain aux céréales."
   ]
  },
  "b6": {
   "id": "b6",
   "slot": "breakfast",
   "title": "Yaourt, banane, amandes et pain complet",
   "tag": "",
   "items": [
    {
     "k": "yaourt",
     "g": 250,
     "t": "2 yaourts nature"
    },
    {
     "k": "banane",
     "g": 120,
     "t": "1 banane"
    },
    {
     "k": "pain",
     "g": 35,
     "t": "1 tranche de pain complet"
    },
    {
     "k": "amandes",
     "g": 20,
     "t": "20 g d'amandes"
    }
   ],
   "kcal": 428,
   "prot": 19,
   "time": 5,
   "steps": [
    "Verser les yaourts dans un bol, ajouter la banane en rondelles et les amandes.",
    "Servir avec la tranche de pain complet grillée."
   ],
   "alts": [
    "Yaourts : fromage blanc 0 %, même poids.",
    "Banane : 1 pomme ou 1 poire.",
    "Pain : 30 g de flocons d'avoine."
   ]
  },
  "b7": {
   "id": "b7",
   "slot": "breakfast",
   "title": "Omelette aux champignons et pain complet",
   "tag": "",
   "items": [
    {
     "k": "oeuf",
     "g": 120,
     "t": "2 œufs"
    },
    {
     "k": "champignons",
     "g": 100,
     "t": "100 g de champignons de Paris"
    },
    {
     "k": "pain",
     "g": 70,
     "t": "2 tranches de pain complet"
    },
    {
     "k": "beurre",
     "g": 5,
     "t": "1 c. à café de beurre"
    },
    {
     "k": "clementine",
     "g": 70,
     "t": "1 clémentine"
    }
   ],
   "kcal": 447,
   "prot": 25,
   "time": 12,
   "steps": [
    "Faire revenir les champignons émincés dans une poêle antiadhésive 4 minutes.",
    "Ajouter le beurre, verser les œufs battus et cuire 2 à 3 minutes en repliant l'omelette.",
    "Servir avec le pain complet et la clémentine."
   ],
   "alts": [
    "Champignons : épinards frais, même poids.",
    "Œufs : 2 œufs, ou 1 œuf et 60 g de jambon blanc.",
    "Clémentine : 1 kiwi."
   ]
  },
  "b8": {
   "id": "b8",
   "slot": "breakfast",
   "title": "Smoothie épais skyr-banane-épinards",
   "tag": "",
   "items": [
    {
     "k": "skyr",
     "g": 150,
     "t": "150 g de skyr nature"
    },
    {
     "k": "banane",
     "g": 120,
     "t": "1 banane"
    },
    {
     "k": "epinards",
     "g": 30,
     "t": "30 g d'épinards"
    },
    {
     "k": "flocons",
     "g": 40,
     "t": "40 g de flocons d'avoine"
    },
    {
     "k": "amandes",
     "g": 15,
     "t": "15 g d'amandes"
    }
   ],
   "kcal": 446,
   "prot": 27,
   "time": 5,
   "steps": [
    "Mixer le skyr, la banane, les épinards et 100 ml d'eau jusqu'à obtenir une texture lisse.",
    "Verser dans un bol, parsemer de flocons d'avoine et d'amandes concassées."
   ],
   "alts": [
    "Épinards : concombre, même poids.",
    "Banane : 150 g de fruits rouges.",
    "Skyr : fromage blanc 0 %."
   ]
  },
  "s1": {
   "id": "s1",
   "slot": "snack",
   "title": "Pomme et amandes",
   "tag": "",
   "items": [
    {
     "k": "pomme",
     "g": 150,
     "t": "1 pomme"
    },
    {
     "k": "amandes",
     "g": 25,
     "t": "25 g d'amandes"
    }
   ],
   "kcal": 228,
   "prot": 6,
   "time": 1,
   "steps": [
    "Croquer la pomme avec les amandes, sans écran si possible."
   ],
   "alts": [
    "Pomme : poire ou 2 clémentines.",
    "Amandes : noix, même poids."
   ]
  },
  "s2": {
   "id": "s2",
   "slot": "snack",
   "title": "Yaourt nature, fruits rouges et noix",
   "tag": "",
   "items": [
    {
     "k": "yaourt",
     "g": 250,
     "t": "2 yaourts nature"
    },
    {
     "k": "fruits_rouges",
     "g": 100,
     "t": "100 g de fruits rouges (frais ou surgelés)"
    },
    {
     "k": "noix",
     "g": 10,
     "t": "10 g de noix"
    }
   ],
   "kcal": 222,
   "prot": 12,
   "time": 2,
   "steps": [
    "Verser les yaourts dans un bol, ajouter les fruits rouges et les noix."
   ],
   "alts": [
    "Yaourts : fromage blanc 0 %.",
    "Fruits rouges : 1 pomme en dés."
   ]
  },
  "s3": {
   "id": "s3",
   "slot": "snack",
   "title": "Fromage blanc au miel et aux noix",
   "tag": "",
   "items": [
    {
     "k": "fromage_blanc",
     "g": 150,
     "t": "150 g de fromage blanc 0 %"
    },
    {
     "k": "miel",
     "g": 7,
     "t": "1 c. à café de miel"
    },
    {
     "k": "noix",
     "g": 20,
     "t": "20 g de noix"
    }
   ],
   "kcal": 220,
   "prot": 15,
   "time": 2,
   "steps": [
    "Mélanger le fromage blanc et le miel, parsemer de noix concassées."
   ],
   "alts": [
    "Fromage blanc : skyr, même poids.",
    "Noix : amandes."
   ]
  },
  "s4": {
   "id": "s4",
   "slot": "snack",
   "title": "Houmous et bâtonnets de légumes",
   "tag": "",
   "items": [
    {
     "k": "houmous",
     "g": 70,
     "t": "70 g de houmous"
    },
    {
     "k": "carotte",
     "g": 150,
     "t": "150 g de carottes"
    },
    {
     "k": "concombre",
     "g": 100,
     "t": "100 g de concombre"
    }
   ],
   "kcal": 226,
   "prot": 7,
   "time": 5,
   "steps": [
    "Couper les carottes et le concombre en bâtonnets.",
    "Tremper dans le houmous."
   ],
   "alts": [
    "Houmous : 2 c. à soupe de fromage blanc aux herbes.",
    "Légumes : radis, poivron, céleri."
   ]
  },
  "s5": {
   "id": "s5",
   "slot": "snack",
   "title": "Chocolat noir et orange",
   "tag": "",
   "items": [
    {
     "k": "chocolat",
     "g": 20,
     "t": "2 carrés de chocolat noir 70 %"
    },
    {
     "k": "orange",
     "g": 150,
     "t": "1 orange"
    },
    {
     "k": "amandes",
     "g": 8,
     "t": "8 g d'amandes"
    }
   ],
   "kcal": 230,
   "prot": 5,
   "time": 2,
   "steps": [
    "Éplucher l'orange, déguster avec les carrés de chocolat noir et quelques amandes."
   ],
   "alts": [
    "Orange : 2 clémentines.",
    "Chocolat : 1 carré de plus et 5 g d'amandes en moins."
   ]
  },
  "s6": {
   "id": "s6",
   "slot": "snack",
   "title": "Œufs durs et crudités",
   "tag": "",
   "items": [
    {
     "k": "oeuf",
     "g": 120,
     "t": "2 œufs"
    },
    {
     "k": "tomate",
     "g": 100,
     "t": "100 g de tomates"
    },
    {
     "k": "concombre",
     "g": 100,
     "t": "100 g de concombre"
    }
   ],
   "kcal": 210,
   "prot": 16,
   "time": 12,
   "steps": [
    "Cuire les œufs 9 minutes dans l'eau bouillante, refroidir et écaler.",
    "Servir avec les tomates et le concombre, sel et poivre."
   ],
   "alts": [
    "Œufs : 2 tranches de jambon blanc et 1 œuf dur.",
    "Crudités : radis, carottes."
   ]
  },
  "s7": {
   "id": "s7",
   "slot": "snack",
   "title": "Skyr, banane et amandes",
   "tag": "",
   "items": [
    {
     "k": "skyr",
     "g": 150,
     "t": "150 g de skyr nature"
    },
    {
     "k": "banane",
     "g": 120,
     "t": "1 banane"
    },
    {
     "k": "amandes",
     "g": 5,
     "t": "5 g d'amandes"
    }
   ],
   "kcal": 231,
   "prot": 19,
   "time": 3,
   "steps": [
    "Mélanger le skyr avec la banane en rondelles, parsemer d'amandes."
   ],
   "alts": [
    "Banane : fruits rouges 150 g.",
    "Skyr : fromage blanc 0 %."
   ]
  },
  "s8": {
   "id": "s8",
   "slot": "snack",
   "title": "Poire, emmental et noix",
   "tag": "",
   "items": [
    {
     "k": "poire",
     "g": 150,
     "t": "1 poire"
    },
    {
     "k": "emmental",
     "g": 30,
     "t": "30 g d'emmental"
    },
    {
     "k": "noix",
     "g": 5,
     "t": "5 g de noix"
    }
   ],
   "kcal": 229,
   "prot": 10,
   "time": 2,
   "steps": [
    "Couper la poire et l'emmental en morceaux, ajouter les noix."
   ],
   "alts": [
    "Emmental : 30 g de fromage de chèvre frais.",
    "Poire : pomme."
   ]
  },
  "l1": {
   "id": "l1",
   "slot": "lunch",
   "title": "Poulet rôti, quinoa et légumes rôtis",
   "tag": "volaille",
   "items": [
    {
     "k": "poulet",
     "g": 130,
     "t": "130 g de blanc de poulet (cuit)"
    },
    {
     "k": "quinoa",
     "g": 220,
     "t": "220 g de quinoa (cuit)"
    },
    {
     "k": "courgette",
     "g": 150,
     "t": "150 g de courgette"
    },
    {
     "k": "poivron",
     "g": 100,
     "t": "100 g de poivron"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "pomme",
     "g": 150,
     "t": "1 pomme"
    }
   ],
   "kcal": 700,
   "prot": 53,
   "time": 35,
   "steps": [
    "Préchauffer le four à 200 °C. Couper la courgette et le poivron en morceaux, les mélanger avec l'huile d'olive, sel et poivre.",
    "Enfourner les légumes 25 minutes avec le poulet assaisonné (herbes de Provence, citron).",
    "Cuire le quinoa 12 minutes dans 2 fois son volume d'eau salée, égoutter.",
    "Servir, et terminer avec la pomme."
   ],
   "alts": [
    "Poulet : dinde, même poids.",
    "Quinoa : riz complet, même poids cuit.",
    "Légumes : aubergine ou brocoli."
   ]
  },
  "l2": {
   "id": "l2",
   "slot": "lunch",
   "title": "Dinde, riz complet et haricots verts",
   "tag": "volaille",
   "items": [
    {
     "k": "dinde",
     "g": 130,
     "t": "130 g de blanc de dinde (cuit)"
    },
    {
     "k": "riz",
     "g": 200,
     "t": "200 g de riz complet (cuit)"
    },
    {
     "k": "haricots_verts",
     "g": 200,
     "t": "200 g de haricots verts"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "kiwi",
     "g": 160,
     "t": "2 kiwis"
    }
   ],
   "kcal": 685,
   "prot": 49,
   "time": 25,
   "steps": [
    "Cuire le riz complet 25 minutes dans l'eau bouillante salée.",
    "Cuire les haricots verts 8 minutes à l'eau ou à la vapeur, les passer à la poêle avec l'huile d'olive et une gousse d'ail.",
    "Saisir l'escalope de dinde 4 minutes de chaque côté, assaisonner avec du citron et du poivre.",
    "Servir avec les 2 kiwis en dessert."
   ],
   "alts": [
    "Dinde : poulet ou filet de porc, même poids.",
    "Riz : quinoa ou pâtes complètes.",
    "Kiwis : 1 pomme."
   ]
  },
  "l3": {
   "id": "l3",
   "slot": "lunch",
   "title": "Salade de poulet, pommes de terre et œuf",
   "tag": "volaille",
   "items": [
    {
     "k": "poulet",
     "g": 130,
     "t": "130 g de blanc de poulet (cuit)"
    },
    {
     "k": "pdt",
     "g": 250,
     "t": "250 g de pommes de terre (cuit)"
    },
    {
     "k": "salade",
     "g": 100,
     "t": "100 g de salade verte"
    },
    {
     "k": "tomate",
     "g": 100,
     "t": "100 g de tomates"
    },
    {
     "k": "oeuf",
     "g": 60,
     "t": "1 œuf"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "clementine",
     "g": 140,
     "t": "2 clémentines"
    }
   ],
   "kcal": 693,
   "prot": 56,
   "time": 25,
   "steps": [
    "Cuire les pommes de terre 20 minutes à l'eau salée, les couper en rondelles et les laisser tiédir.",
    "Cuire l'œuf 9 minutes, l'écaler et le couper en quartiers.",
    "Mélanger la salade, les tomates, les pommes de terre, le poulet en lamelles et l'œuf. Assaisonner avec l'huile d'olive, du vinaigre et de la moutarde.",
    "Terminer avec les 2 clémentines."
   ],
   "alts": [
    "Poulet : thon au naturel, même poids.",
    "Pommes de terre : 150 g de riz cuit.",
    "Clémentines : 1 pomme."
   ]
  },
  "l4": {
   "id": "l4",
   "slot": "lunch",
   "title": "Pavé de saumon, patate douce et brocoli",
   "tag": "poisson",
   "items": [
    {
     "k": "saumon",
     "g": 130,
     "t": "130 g de pavé de saumon (cuit)"
    },
    {
     "k": "patate_douce",
     "g": 200,
     "t": "200 g de patate douce (cuit)"
    },
    {
     "k": "brocoli",
     "g": 200,
     "t": "200 g de brocoli"
    },
    {
     "k": "huile",
     "g": 5,
     "t": "½ c. à soupe de huile d'olive"
    },
    {
     "k": "yaourt",
     "g": 125,
     "t": "1 yaourt nature"
    },
    {
     "k": "pomme",
     "g": 150,
     "t": "1 pomme"
    }
   ],
   "kcal": 698,
   "prot": 43,
   "time": 30,
   "steps": [
    "Préchauffer le four à 200 °C. Cuire la patate douce en gros cubes 25 minutes avec la moitié de l'huile.",
    "Cuire le brocoli 6 à 8 minutes à la vapeur.",
    "Poser le saumon sur du papier cuisson avec citron et aneth, cuire 12 minutes au four.",
    "Servir avec le yaourt et la pomme."
   ],
   "alts": [
    "Saumon : cabillaud ou truite, même poids.",
    "Patate douce : pommes de terre, même poids.",
    "Brocoli : haricots verts."
   ]
  },
  "l5": {
   "id": "l5",
   "slot": "lunch",
   "title": "Thon, pâtes complètes, tomates et courgette",
   "tag": "poisson",
   "items": [
    {
     "k": "thon",
     "g": 120,
     "t": "120 g de thon au naturel (boîte, égoutté)"
    },
    {
     "k": "pates",
     "g": 200,
     "t": "200 g de pâtes complètes (cuit)"
    },
    {
     "k": "tomate",
     "g": 150,
     "t": "150 g de tomates"
    },
    {
     "k": "courgette",
     "g": 150,
     "t": "150 g de courgette"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "parmesan",
     "g": 10,
     "t": "10 g de parmesan râpé"
    },
    {
     "k": "kiwi",
     "g": 160,
     "t": "2 kiwis"
    }
   ],
   "kcal": 688,
   "prot": 51,
   "time": 20,
   "steps": [
    "Cuire les pâtes complètes selon le temps indiqué sur le paquet.",
    "Faire revenir la courgette en dés dans l'huile d'olive 5 minutes, ajouter les tomates coupées et cuire 5 minutes.",
    "Mélanger avec les pâtes et le thon émietté, parsemer de parmesan.",
    "Terminer avec les 2 kiwis."
   ],
   "alts": [
    "Thon : sardines au naturel ou poulet cuit, même poids.",
    "Pâtes : riz complet ou quinoa.",
    "Parmesan : 20 g d'emmental râpé."
   ]
  },
  "l6": {
   "id": "l6",
   "slot": "lunch",
   "title": "Steak haché 5 %, pommes de terre et salade",
   "tag": "viande",
   "items": [
    {
     "k": "boeuf",
     "g": 130,
     "t": "130 g de steak haché 5 % de matière grasse (cuit)"
    },
    {
     "k": "pdt",
     "g": 250,
     "t": "250 g de pommes de terre (cuit)"
    },
    {
     "k": "salade",
     "g": 150,
     "t": "150 g de salade verte"
    },
    {
     "k": "tomate",
     "g": 100,
     "t": "100 g de tomates"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "fromage_blanc",
     "g": 100,
     "t": "100 g de fromage blanc 0 %"
    },
    {
     "k": "pomme",
     "g": 150,
     "t": "1 pomme"
    }
   ],
   "kcal": 702,
   "prot": 53,
   "time": 25,
   "steps": [
    "Cuire les pommes de terre en robe des champs 20 minutes.",
    "Cuire le steak haché 3 minutes de chaque côté dans une poêle antiadhésive.",
    "Préparer la salade avec les tomates, l'huile d'olive et du vinaigre.",
    "Servir avec le fromage blanc et la pomme."
   ],
   "alts": [
    "Steak haché : filet de poulet, même poids.",
    "Pommes de terre : 150 g de pâtes complètes cuites.",
    "Fromage blanc : 1 yaourt nature."
   ]
  },
  "l7": {
   "id": "l7",
   "slot": "lunch",
   "title": "Filet de porc, pâtes complètes et poêlée de champignons",
   "tag": "viande",
   "items": [
    {
     "k": "porc",
     "g": 120,
     "t": "120 g de filet de porc (cuit)"
    },
    {
     "k": "pates",
     "g": 200,
     "t": "200 g de pâtes complètes (cuit)"
    },
    {
     "k": "champignons",
     "g": 200,
     "t": "200 g de champignons de Paris"
    },
    {
     "k": "oignon",
     "g": 50,
     "t": "50 g d'oignon"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "clementine",
     "g": 140,
     "t": "2 clémentines"
    }
   ],
   "kcal": 680,
   "prot": 51,
   "time": 25,
   "steps": [
    "Cuire les pâtes complètes selon le paquet.",
    "Faire revenir l'oignon et les champignons émincés dans l'huile d'olive 8 minutes.",
    "Saisir le filet de porc coupé en médaillons 4 minutes de chaque côté, avec thym et moutarde.",
    "Servir avec les 2 clémentines."
   ],
   "alts": [
    "Filet de porc : dinde ou poulet, même poids.",
    "Pâtes : riz complet.",
    "Champignons : courgettes."
   ]
  },
  "l8": {
   "id": "l8",
   "slot": "lunch",
   "title": "Lentilles vertes, carottes et œuf dur",
   "tag": "vege",
   "items": [
    {
     "k": "lentilles",
     "g": 250,
     "t": "250 g de lentilles vertes (cuit)"
    },
    {
     "k": "carotte",
     "g": 150,
     "t": "150 g de carottes"
    },
    {
     "k": "oeuf",
     "g": 60,
     "t": "1 œuf"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "salade",
     "g": 100,
     "t": "100 g de salade verte"
    },
    {
     "k": "pain",
     "g": 35,
     "t": "1 tranche de pain complet"
    },
    {
     "k": "yaourt",
     "g": 125,
     "t": "1 yaourt nature"
    }
   ],
   "kcal": 679,
   "prot": 41,
   "time": 30,
   "steps": [
    "Cuire les lentilles vertes 20 minutes dans l'eau non salée, puis saler à la fin.",
    "Cuire les carottes en rondelles à la vapeur 12 minutes. Cuire l'œuf 9 minutes.",
    "Mélanger lentilles, carottes et œuf coupé, assaisonner avec l'huile d'olive, du vinaigre et de l'échalote.",
    "Servir avec la salade, le pain complet et le yaourt."
   ],
   "alts": [
    "Lentilles : pois chiches en boîte, même poids.",
    "Œuf : 40 g de feta.",
    "Yaourt : 1 fruit."
   ]
  },
  "l9": {
   "id": "l9",
   "slot": "lunch",
   "title": "Pois chiches, épinards et feta",
   "tag": "vege",
   "items": [
    {
     "k": "pois_chiches",
     "g": 220,
     "t": "220 g de pois chiches (boîte, égouttés)"
    },
    {
     "k": "epinards",
     "g": 200,
     "t": "200 g d'épinards"
    },
    {
     "k": "feta",
     "g": 40,
     "t": "40 g de feta"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "pain",
     "g": 35,
     "t": "1 tranche de pain complet"
    },
    {
     "k": "tomate",
     "g": 100,
     "t": "100 g de tomates"
    },
    {
     "k": "clementine",
     "g": 70,
     "t": "1 clémentine"
    }
   ],
   "kcal": 686,
   "prot": 34,
   "time": 15,
   "steps": [
    "Rincer et égoutter les pois chiches.",
    "Faire tomber les épinards 3 minutes dans l'huile d'olive, ajouter les pois chiches et les tomates en dés, réchauffer 5 minutes avec du cumin.",
    "Émietter la feta sur le dessus. Servir avec le pain complet et la clémentine."
   ],
   "alts": [
    "Pois chiches : lentilles ou haricots rouges, même poids.",
    "Feta : fromage de chèvre frais.",
    "Épinards : blettes ou roquette."
   ]
  },
  "l10": {
   "id": "l10",
   "slot": "lunch",
   "title": "Tofu sauté aux légumes et riz complet",
   "tag": "vege",
   "items": [
    {
     "k": "tofu",
     "g": 150,
     "t": "150 g de tofu ferme"
    },
    {
     "k": "riz",
     "g": 200,
     "t": "200 g de riz complet (cuit)"
    },
    {
     "k": "poivron",
     "g": 100,
     "t": "100 g de poivron"
    },
    {
     "k": "brocoli",
     "g": 150,
     "t": "150 g de brocoli"
    },
    {
     "k": "carotte",
     "g": 100,
     "t": "100 g de carottes"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "amandes",
     "g": 10,
     "t": "10 g d'amandes"
    }
   ],
   "kcal": 692,
   "prot": 33,
   "time": 25,
   "steps": [
    "Cuire le riz complet 25 minutes.",
    "Couper le tofu en cubes, le faire dorer 5 minutes dans une poêle avec la moitié de l'huile.",
    "Ajouter les légumes en morceaux, cuire 8 minutes à feu vif avec de la sauce soja légère et du gingembre.",
    "Servir sur le riz, parsemer d'amandes concassées."
   ],
   "alts": [
    "Tofu : poulet, même poids.",
    "Riz : quinoa ou nouilles de riz.",
    "Légumes : courgettes, champignons, chou."
   ]
  },
  "d1": {
   "id": "d1",
   "slot": "dinner",
   "title": "Cabillaud au four, pommes de terre vapeur et haricots verts",
   "tag": "poisson",
   "items": [
    {
     "k": "cabillaud",
     "g": 170,
     "t": "170 g de cabillaud (cuit)"
    },
    {
     "k": "pdt",
     "g": 250,
     "t": "250 g de pommes de terre (cuit)"
    },
    {
     "k": "haricots_verts",
     "g": 200,
     "t": "200 g de haricots verts"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "yaourt",
     "g": 125,
     "t": "1 yaourt nature"
    },
    {
     "k": "pomme",
     "g": 150,
     "t": "1 pomme"
    }
   ],
   "kcal": 656,
   "prot": 52,
   "time": 30,
   "steps": [
    "Cuire les pommes de terre 20 minutes à la vapeur.",
    "Poser le cabillaud sur du papier cuisson avec citron, persil et la moitié de l'huile, cuire 12 minutes à 180 °C.",
    "Cuire les haricots verts 8 minutes, assaisonner avec le reste d'huile.",
    "Terminer avec le yaourt et la pomme."
   ],
   "alts": [
    "Cabillaud : colin ou lieu, même poids.",
    "Pommes de terre : 150 g de riz cuit.",
    "Haricots verts : brocoli."
   ]
  },
  "d2": {
   "id": "d2",
   "slot": "dinner",
   "title": "Saumon, quinoa et brocoli",
   "tag": "poisson",
   "items": [
    {
     "k": "saumon",
     "g": 120,
     "t": "120 g de pavé de saumon (cuit)"
    },
    {
     "k": "quinoa",
     "g": 150,
     "t": "150 g de quinoa (cuit)"
    },
    {
     "k": "brocoli",
     "g": 200,
     "t": "200 g de brocoli"
    },
    {
     "k": "huile",
     "g": 5,
     "t": "½ c. à soupe de huile d'olive"
    },
    {
     "k": "yaourt",
     "g": 125,
     "t": "1 yaourt nature"
    },
    {
     "k": "kiwi",
     "g": 80,
     "t": "1 kiwi"
    }
   ],
   "kcal": 643,
   "prot": 45,
   "time": 25,
   "steps": [
    "Cuire le quinoa 12 minutes.",
    "Cuire le brocoli 7 minutes à la vapeur.",
    "Cuire le saumon 4 minutes de chaque côté à la poêle antiadhésive, avec citron et aneth.",
    "Servir avec un filet d'huile d'olive, le yaourt et le kiwi."
   ],
   "alts": [
    "Saumon : truite ou maquereau, même poids.",
    "Quinoa : riz complet.",
    "Brocoli : épinards."
   ]
  },
  "d3": {
   "id": "d3",
   "slot": "dinner",
   "title": "Crevettes sautées, riz complet et poêlée de légumes",
   "tag": "poisson",
   "items": [
    {
     "k": "crevettes",
     "g": 150,
     "t": "150 g de crevettes cuites décortiquées"
    },
    {
     "k": "riz",
     "g": 180,
     "t": "180 g de riz complet (cuit)"
    },
    {
     "k": "courgette",
     "g": 150,
     "t": "150 g de courgette"
    },
    {
     "k": "poivron",
     "g": 100,
     "t": "100 g de poivron"
    },
    {
     "k": "champignons",
     "g": 100,
     "t": "100 g de champignons de Paris"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "fromage_blanc",
     "g": 100,
     "t": "100 g de fromage blanc 0 %"
    },
    {
     "k": "clementine",
     "g": 140,
     "t": "2 clémentines"
    }
   ],
   "kcal": 645,
   "prot": 50,
   "time": 25,
   "steps": [
    "Cuire le riz complet 25 minutes.",
    "Faire sauter les légumes en dés dans l'huile d'olive 8 minutes à feu vif.",
    "Ajouter les crevettes, de l'ail, du gingembre et un peu de sauce soja, réchauffer 3 minutes.",
    "Servir avec le fromage blanc et les clémentines."
   ],
   "alts": [
    "Crevettes : cabillaud ou tofu, même poids.",
    "Riz : quinoa.",
    "Légumes : brocoli, haricots verts."
   ]
  },
  "d4": {
   "id": "d4",
   "slot": "dinner",
   "title": "Omelette de 3 œufs, salade et pain complet",
   "tag": "oeuf",
   "items": [
    {
     "k": "oeuf",
     "g": 180,
     "t": "3 œufs"
    },
    {
     "k": "salade",
     "g": 150,
     "t": "150 g de salade verte"
    },
    {
     "k": "tomate",
     "g": 150,
     "t": "150 g de tomates"
    },
    {
     "k": "pain",
     "g": 70,
     "t": "2 tranches de pain complet"
    },
    {
     "k": "huile",
     "g": 5,
     "t": "½ c. à soupe de huile d'olive"
    },
    {
     "k": "fromage_blanc",
     "g": 100,
     "t": "100 g de fromage blanc 0 %"
    },
    {
     "k": "clementine",
     "g": 140,
     "t": "2 clémentines"
    }
   ],
   "kcal": 651,
   "prot": 41,
   "time": 15,
   "steps": [
    "Battre les œufs avec sel, poivre et herbes.",
    "Chauffer l'huile d'olive dans une poêle antiadhésive, verser les œufs et cuire 3 minutes en repliant l'omelette.",
    "Préparer la salade et les tomates, servir avec le pain complet, le fromage blanc et les clémentines."
   ],
   "alts": [
    "Œufs : 2 œufs et 60 g de jambon blanc.",
    "Pain : 150 g de pommes de terre.",
    "Salade : haricots verts froids."
   ]
  },
  "d5": {
   "id": "d5",
   "slot": "dinner",
   "title": "Poulet au citron, ratatouille et pommes de terre",
   "tag": "volaille",
   "items": [
    {
     "k": "poulet",
     "g": 130,
     "t": "130 g de blanc de poulet (cuit)"
    },
    {
     "k": "courgette",
     "g": 150,
     "t": "150 g de courgette"
    },
    {
     "k": "aubergine",
     "g": 100,
     "t": "100 g d'aubergine"
    },
    {
     "k": "poivron",
     "g": 100,
     "t": "100 g de poivron"
    },
    {
     "k": "tomate",
     "g": 100,
     "t": "100 g de tomates"
    },
    {
     "k": "pdt",
     "g": 200,
     "t": "200 g de pommes de terre (cuit)"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "yaourt",
     "g": 125,
     "t": "1 yaourt nature"
    },
    {
     "k": "clementine",
     "g": 70,
     "t": "1 clémentine"
    }
   ],
   "kcal": 649,
   "prot": 55,
   "time": 40,
   "steps": [
    "Couper courgette, aubergine, poivron et tomate en dés. Les faire revenir dans l'huile d'olive 10 minutes, puis mijoter 20 minutes à couvert avec du thym.",
    "Cuire les pommes de terre 20 minutes à la vapeur.",
    "Faire dorer le poulet 5 minutes de chaque côté avec du jus de citron et du poivre.",
    "Servir avec le yaourt et la clémentine."
   ],
   "alts": [
    "Poulet : dinde, même poids.",
    "Pommes de terre : 120 g de riz cuit.",
    "Ratatouille : poêlée de haricots verts."
   ]
  },
  "d6": {
   "id": "d6",
   "slot": "dinner",
   "title": "Dinde, purée de patate douce et épinards",
   "tag": "volaille",
   "items": [
    {
     "k": "dinde",
     "g": 130,
     "t": "130 g de blanc de dinde (cuit)"
    },
    {
     "k": "patate_douce",
     "g": 200,
     "t": "200 g de patate douce (cuit)"
    },
    {
     "k": "epinards",
     "g": 200,
     "t": "200 g d'épinards"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "creme",
     "g": 15,
     "t": "1 c. à soupe de crème légère"
    },
    {
     "k": "yaourt",
     "g": 125,
     "t": "1 yaourt nature"
    },
    {
     "k": "clementine",
     "g": 140,
     "t": "2 clémentines"
    }
   ],
   "kcal": 656,
   "prot": 53,
   "time": 30,
   "steps": [
    "Cuire la patate douce en cubes 15 minutes, l'écraser avec la crème légère, sel et poivre.",
    "Faire tomber les épinards 3 minutes dans l'huile d'olive avec de l'ail.",
    "Saisir la dinde 4 minutes de chaque côté, noix de muscade et poivre.",
    "Servir avec le yaourt et les clémentines."
   ],
   "alts": [
    "Dinde : poulet, même poids.",
    "Patate douce : pommes de terre.",
    "Épinards : haricots verts."
   ]
  },
  "d7": {
   "id": "d7",
   "slot": "dinner",
   "title": "Curry de pois chiches et épinards, riz complet",
   "tag": "vege",
   "items": [
    {
     "k": "pois_chiches",
     "g": 180,
     "t": "180 g de pois chiches (boîte, égouttés)"
    },
    {
     "k": "epinards",
     "g": 150,
     "t": "150 g d'épinards"
    },
    {
     "k": "tomate",
     "g": 150,
     "t": "150 g de tomates"
    },
    {
     "k": "oignon",
     "g": 50,
     "t": "50 g d'oignon"
    },
    {
     "k": "riz",
     "g": 120,
     "t": "120 g de riz complet (cuit)"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "skyr",
     "g": 100,
     "t": "100 g de skyr nature"
    }
   ],
   "kcal": 636,
   "prot": 35,
   "time": 30,
   "steps": [
    "Faire revenir l'oignon haché dans l'huile d'olive, ajouter 1 c. à café de curry et les tomates en dés, cuire 5 minutes.",
    "Ajouter les pois chiches égouttés et les épinards, mijoter 10 minutes.",
    "Cuire le riz complet 25 minutes. Servir avec le skyr nature en accompagnement."
   ],
   "alts": [
    "Pois chiches : lentilles ou haricots rouges.",
    "Skyr : yaourt grec nature.",
    "Riz : quinoa."
   ]
  },
  "d8": {
   "id": "d8",
   "slot": "dinner",
   "title": "Soupe de légumes, tartine de chèvre et œuf",
   "tag": "vege",
   "items": [
    {
     "k": "soupe",
     "g": 400,
     "t": "400 ml de soupe de légumes maison"
    },
    {
     "k": "pain",
     "g": 70,
     "t": "2 tranches de pain complet"
    },
    {
     "k": "chevre",
     "g": 60,
     "t": "60 g de fromage de chèvre frais"
    },
    {
     "k": "oeuf",
     "g": 60,
     "t": "1 œuf"
    },
    {
     "k": "salade",
     "g": 100,
     "t": "100 g de salade verte"
    },
    {
     "k": "banane",
     "g": 120,
     "t": "1 banane"
    }
   ],
   "kcal": 628,
   "prot": 30,
   "time": 15,
   "steps": [
    "Réchauffer la soupe de légumes maison (voir la liste de courses pour les légumes).",
    "Griller le pain complet, tartiner de fromage de chèvre frais, passer 2 minutes au four.",
    "Cuire l'œuf 9 minutes, servir avec la salade et la banane."
   ],
   "alts": [
    "Chèvre : 40 g de feta.",
    "Œuf : 50 g de jambon blanc.",
    "Banane : 1 pomme."
   ]
  },
  "d9": {
   "id": "d9",
   "slot": "dinner",
   "title": "Lentilles mijotées aux légumes",
   "tag": "vege",
   "items": [
    {
     "k": "lentilles",
     "g": 200,
     "t": "200 g de lentilles vertes (cuit)"
    },
    {
     "k": "tomate",
     "g": 200,
     "t": "200 g de tomates"
    },
    {
     "k": "carotte",
     "g": 100,
     "t": "100 g de carottes"
    },
    {
     "k": "courgette",
     "g": 150,
     "t": "150 g de courgette"
    },
    {
     "k": "oignon",
     "g": 50,
     "t": "50 g d'oignon"
    },
    {
     "k": "huile",
     "g": 10,
     "t": "1 c. à soupe de huile d'olive"
    },
    {
     "k": "skyr",
     "g": 100,
     "t": "100 g de skyr nature"
    },
    {
     "k": "pain",
     "g": 35,
     "t": "1 tranche de pain complet"
    },
    {
     "k": "clementine",
     "g": 140,
     "t": "2 clémentines"
    }
   ],
   "kcal": 652,
   "prot": 38,
   "time": 35,
   "steps": [
    "Faire revenir l'oignon et la carotte en dés dans l'huile d'olive 5 minutes.",
    "Ajouter les tomates, la courgette en dés et les lentilles cuites, mijoter 15 minutes avec du laurier et du thym.",
    "Servir avec le skyr, le pain complet et les clémentines."
   ],
   "alts": [
    "Lentilles : pois chiches ou haricots rouges.",
    "Skyr : yaourt nature.",
    "Pain : 100 g de pommes de terre."
   ]
  },
  "d10": {
   "id": "d10",
   "slot": "dinner",
   "title": "Soupe de légumes, jambon blanc et fromage",
   "tag": "leger",
   "items": [
    {
     "k": "soupe",
     "g": 400,
     "t": "400 ml de soupe de légumes maison"
    },
    {
     "k": "jambon",
     "g": 90,
     "t": "2 tranches de jambon blanc"
    },
    {
     "k": "pain",
     "g": 70,
     "t": "2 tranches de pain complet"
    },
    {
     "k": "emmental",
     "g": 25,
     "t": "25 g d'emmental"
    },
    {
     "k": "yaourt",
     "g": 125,
     "t": "1 yaourt nature"
    },
    {
     "k": "pomme",
     "g": 150,
     "t": "1 pomme"
    }
   ],
   "kcal": 623,
   "prot": 43,
   "time": 10,
   "steps": [
    "Réchauffer la soupe de légumes maison.",
    "Servir avec le jambon blanc, le pain complet et l'emmental.",
    "Terminer avec le yaourt et la pomme."
   ],
   "alts": [
    "Jambon blanc : 2 œufs durs ou 90 g de poulet cuit.",
    "Emmental : 30 g de fromage de chèvre frais.",
    "Pain : 150 g de pommes de terre."
   ]
  }
 },
 "order": {
  "breakfast": [
   "b1",
   "b2",
   "b3",
   "b4",
   "b5",
   "b6",
   "b7",
   "b8"
  ],
  "lunch": [
   "l1",
   "l2",
   "l3",
   "l4",
   "l5",
   "l6",
   "l7",
   "l8",
   "l9",
   "l10"
  ],
  "snack": [
   "s1",
   "s2",
   "s3",
   "s4",
   "s5",
   "s6",
   "s7",
   "s8"
  ],
  "dinner": [
   "d1",
   "d2",
   "d3",
   "d4",
   "d5",
   "d6",
   "d7",
   "d8",
   "d9",
   "d10"
  ]
 },
 "pattern": {
  "lunch": [
   "volaille",
   "vege",
   "viande",
   "poisson",
   "volaille",
   "vege",
   "viande"
  ],
  "dinner": [
   "poisson",
   "oeuf",
   "volaille",
   "vege",
   "poisson",
   "volaille",
   "leger"
  ]
 },
 "tips": [
  {
   "id": "resto",
   "title": "Au restaurant",
   "items": [
    "Avant d'y aller : ne venez pas affamé. Un yaourt ou un fruit en milieu d'après-midi évite de se jeter sur le pain.",
    "Entrée : choisissez crudités, salade, soupe ou poisson fumé. Évitez les fritures, les feuilletés et les charcuteries en grande quantité.",
    "Plat : viande ou poisson grillé, rôti ou vapeur, avec des légumes. Gardez un féculent de la taille de votre poing, soit environ 150 g cuits. Demandez les sauces à part.",
    "Frites : demandez des légumes à la place une fois sur deux.",
    "Pain : une petite tranche au maximum, après avoir commencé le repas, sans beurre.",
    "Dessert : fruit frais, sorbet ou café gourmand partagé. Un dessert plaisir par semaine, à partager.",
    "Boissons : de l'eau d'abord. Pas de soda. Si vous buvez de l'alcool, un verre pendant le repas, jamais à jeun, en alternant avec de l'eau.",
    "Cuisine italienne : poisson ou viande grillée plutôt que pizza, pâtes en petite portion avec une sauce tomate.",
    "Cuisine japonaise : sashimi, soupe miso, brochettes. Limitez les tempuras et prenez le riz en demi-portion.",
    "Brasserie : steak ou poisson grillé avec légumes, salade en entrée, pas de sauce à la crème.",
    "Kebab : assiette de viande grillée avec salade, sans frites ni sauce blanche."
   ]
  },
  {
   "id": "voyage",
   "title": "En voyage",
   "items": [
    "Avant le départ : préparez des collations qui se transportent bien, comme des amandes, des fruits frais et des yaourts à boire nature.",
    "Aéroport ou gare : privilégiez un fruit, un yaourt nature ou un sandwich complet au poulet et aux crudités, sans mayonnaise.",
    "Petit déjeuner d'hôtel : œufs, yaourt nature, fruits frais, pain complet, flocons d'avoine. Évitez les viennoiseries et limitez le jus de fruits à un petit verre.",
    "En route : eau, fruits et amandes dans la voiture. Évitez les sodas et les viennoiseries des stations-service.",
    "Hydratation : buvez régulièrement, surtout par temps chaud. L'alcool déshydrate davantage en voyage.",
    "Marche : visiter à pied compte pour vos 30 à 45 minutes de marche. Passez vos pas dans l'application le soir.",
    "Horaires : gardez des repas à heures régulières, même en vacances, pour ne pas grignoter.",
    "Un écart ne change pas le bilan de la semaine. Reprenez simplement au repas suivant."
   ]
  },
  {
   "id": "fetes",
   "title": "Fêtes et repas de famille",
   "items": [
    "Ne sautez pas de repas dans la journée pour « faire de la place » : vous arriveriez trop affamé.",
    "Composez votre assiette : la moitié en légumes, un quart de protéines, un quart de féculents.",
    "Servez-vous une seule fois. Goûtez ce qui vous fait vraiment plaisir et laissez le reste.",
    "Apéritif : crudités, olives et une petite poignée de noix. Limitez les feuilletés et les chips.",
    "Alcool : décidez avant le repas du nombre de verres et alternez avec de l'eau.",
    "Bûche ou dessert : une part fine, savourée lentement.",
    "Après le repas : 20 à 30 minutes de marche, c'est facile et efficace."
   ]
  },
  {
   "id": "reperes",
   "title": "Repères sans balance",
   "items": [
    "Protéines : la paume de la main, sans les doigts, soit environ 120 à 150 g de viande ou de poisson cuits.",
    "Féculents : le poing fermé, soit environ 150 à 200 g cuits.",
    "Légumes : deux mains pleines, à chaque déjeuner et à chaque dîner.",
    "Matières grasses : le pouce, soit environ 1 c. à soupe d'huile d'olive par repas.",
    "Calories des boissons alcoolisées, à compter en plus du programme : vin 12 cl environ 85 kcal, bière 25 cl environ 105 kcal, champagne 10 cl environ 80 kcal, alcool fort 4 cl environ 90 kcal."
   ]
  }
 ],
 "catOrder": [
  "Fruits et légumes",
  "Viandes, poissons, œufs",
  "Produits laitiers",
  "Féculents et légumineuses",
  "Épicerie"
 ]
};
