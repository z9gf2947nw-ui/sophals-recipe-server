
const germanRecipes = [
  {
    id: 1,
    title: "Käsespätzle",
    category: "Hauptgericht",
    ingredients: [
      "400 g Spätzle",
      "200 g geriebener Käse",
      "2 Zwiebeln",
      "2 EL Butter",
      "Salz und Pfeffer"
    ],
    instructions: [
      "Spätzle nach Packungsanleitung kochen.",
      "Zwiebeln in Ringe schneiden und in Butter anbraten.",
      "Spätzle und Käse abwechselnd in eine Pfanne geben.",
      "Erwärmen, bis der Käse geschmolzen ist.",
      "Mit den Zwiebeln servieren."
    ]
  },
  {
    id: 2,
    title: "Kartoffelpuffer",
    category: "Hauptgericht",
    ingredients: [
      "800 g Kartoffeln",
      "1 Zwiebel",
      "2 Eier",
      "3 EL Mehl",
      "Salz",
      "Öl zum Braten"
    ],
    instructions: [
      "Kartoffeln und Zwiebel fein reiben.",
      "Überschüssige Flüssigkeit ausdrücken.",
      "Eier, Mehl und Salz unterrühren.",
      "Kleine Puffer formen.",
      "In einer Pfanne goldbraun ausbacken."
    ]
  },
  {
    id: 3,
    title: "Flammkuchen",
    category: "Hauptgericht",
    ingredients: [
      "1 Flammkuchenteig",
      "150 g Crème fraîche",
      "100 g Speckwürfel",
      "1 Zwiebel",
      "Pfeffer"
    ],
    instructions: [
      "Backofen vorheizen.",
      "Teig auf einem Backblech ausrollen.",
      "Mit Crème fraîche bestreichen.",
      "Zwiebeln und Speck darauf verteilen.",
      "Goldbraun backen."
    ]
  },
  {
    id: 4,
    title: "Linseneintopf",
    category: "Suppe und Eintopf",
    ingredients: [
      "250 g Tellerlinsen",
      "2 Kartoffeln",
      "2 Möhren",
      "1 Zwiebel",
      "1 Liter Gemüsebrühe",
      "Salz und Pfeffer"
    ],
    instructions: [
      "Gemüse schälen und würfeln.",
      "Zwiebel in einem Topf anschwitzen.",
      "Linsen, Gemüse und Brühe hinzufügen.",
      "Köcheln lassen, bis alles weich ist.",
      "Mit Salz und Pfeffer abschmecken."
    ]
  },
  {
    id: 5,
    title: "Kartoffelsuppe",
    category: "Suppe und Eintopf",
    ingredients: [
      "600 g Kartoffeln",
      "2 Möhren",
      "1 Stange Lauch",
      "1 Zwiebel",
      "1 Liter Gemüsebrühe",
      "100 ml Sahne"
    ],
    instructions: [
      "Gemüse schälen und klein schneiden.",
      "Zwiebel in einem Topf anschwitzen.",
      "Kartoffeln, Möhren, Lauch und Brühe hinzufügen.",
      "Weich kochen und teilweise pürieren.",
      "Sahne einrühren und abschmecken."
    ]
  },
  {
    id: 6,
    title: "Semmelknödel",
    category: "Beilage",
    ingredients: [
      "5 altbackene Brötchen",
      "250 ml Milch",
      "2 Eier",
      "1 Zwiebel",
      "Petersilie",
      "Salz und Pfeffer"
    ],
    instructions: [
      "Brötchen in kleine Würfel schneiden.",
      "Milch erwärmen und darübergeben.",
      "Zwiebel anbraten und mit Eiern und Petersilie hinzufügen.",
      "Alles vermengen und Knödel formen.",
      "In heißem Salzwasser gar ziehen lassen."
    ]
  },
  {
    id: 7,
    title: "Rinderrouladen",
    category: "Hauptgericht",
    ingredients: [
      "4 Rinderrouladen",
      "2 Gewürzgurken",
      "2 Zwiebeln",
      "4 TL Senf",
      "500 ml Gemüsebrühe",
      "Salz und Pfeffer"
    ],
    instructions: [
      "Rouladen mit Senf bestreichen.",
      "Mit Gurken und Zwiebeln belegen.",
      "Aufrollen und mit Küchengarn fixieren.",
      "Rundherum anbraten.",
      "Brühe hinzufügen und zugedeckt schmoren, bis das Fleisch zart ist."
    ]
  },
  {
    id: 8,
    title: "Kaiserschmarrn",
    category: "Dessert",
    ingredients: [
      "4 Eier",
      "250 ml Milch",
      "150 g Mehl",
      "2 EL Zucker",
      "1 EL Butter",
      "Puderzucker"
    ],
    instructions: [
      "Eier trennen.",
      "Eigelb, Milch, Mehl und Zucker verrühren.",
      "Eiweiß steif schlagen und unterheben.",
      "Teig in Butter ausbacken.",
      "In Stücke teilen und mit Puderzucker servieren."
    ]
  },
  {
    id: 9,
    title: "Apfelpfannkuchen",
    category: "Dessert",
    ingredients: [
      "2 Äpfel",
      "200 g Mehl",
      "250 ml Milch",
      "2 Eier",
      "1 EL Zucker",
      "Butter"
    ],
    instructions: [
      "Äpfel in dünne Scheiben schneiden.",
      "Mehl, Milch, Eier und Zucker verrühren.",
      "Butter in einer Pfanne erhitzen.",
      "Teig und Apfelscheiben hineingeben.",
      "Von beiden Seiten goldbraun backen."
    ]
  },
  {
    id: 10,
    title: "Schwarzwälder Kirschtorte",
    category: "Kuchen",
    ingredients: [
      "1 Schokoladenbiskuitboden",
      "1 Glas Sauerkirschen",
      "500 ml Sahne",
      "2 Päckchen Sahnesteif",
      "Schokoraspeln"
    ],
    instructions: [
      "Biskuitboden in mehrere Böden teilen.",
      "Sahne mit Sahnesteif aufschlagen.",
      "Kirschen abtropfen lassen.",
      "Böden mit Kirschen und Sahne schichten.",
      "Mit Sahne und Schokoraspeln verzieren und kalt stellen."
    ]
  }

  ,
  {
    id: 11,
    title: "Maultaschen",
    category: "Hauptgericht",
    ingredients: ["500 g Maultaschen", "1 Zwiebel", "1 EL Butter", "1 Liter Gemüsebrühe", "Petersilie"],
    instructions: ["Zwiebel klein schneiden.", "In Butter anbraten.", "Brühe erhitzen.", "Maultaschen darin nach Packungsanleitung garen.", "Mit Zwiebeln und Petersilie servieren."]
  },
  {
    id: 12,
    title: "Currywurst mit Pommes",
    category: "Hauptgericht",
    ingredients: ["4 Bratwürste", "400 g Kartoffeln", "200 ml passierte Tomaten", "2 EL Currypulver", "1 TL Paprikapulver"],
    instructions: ["Kartoffeln in Pommes schneiden.", "Im Backofen knusprig backen.", "Tomatensoße mit Gewürzen erwärmen.", "Würste braten.", "Mit Soße und Currypulver servieren."]
  },
  {
    id: 13,
    title: "Königsberger Klopse",
    category: "Hauptgericht",
    ingredients: ["500 g Hackfleisch", "1 Ei", "1 altbackenes Brötchen", "500 ml Gemüsebrühe", "2 EL Kapern", "100 ml Sahne"],
    instructions: ["Brötchen einweichen.", "Mit Hackfleisch und Ei vermengen.", "Klopse formen.", "In Brühe gar ziehen lassen.", "Aus Brühe, Sahne und Kapern eine Soße zubereiten."]
  },
  {
    id: 14,
    title: "Grünkohl mit Kartoffeln",
    category: "Hauptgericht",
    ingredients: ["500 g Grünkohl", "500 g Kartoffeln", "1 Zwiebel", "250 ml Gemüsebrühe", "Salz und Pfeffer"],
    instructions: ["Zwiebel würfeln und anbraten.", "Grünkohl hinzufügen.", "Brühe angießen.", "Kartoffeln separat kochen.", "Grünkohl weich garen und mit Kartoffeln servieren."]
  },
  {
    id: 15,
    title: "Bayerischer Wurstsalat",
    category: "Salat",
    ingredients: ["300 g Lyoner", "1 rote Zwiebel", "3 Gewürzgurken", "3 EL Essig", "3 EL Öl", "Pfeffer"],
    instructions: ["Wurst in Streifen schneiden.", "Zwiebel und Gurken schneiden.", "Essig und Öl verrühren.", "Alles vermischen.", "Durchziehen lassen."]
  },
  {
    id: 16,
    title: "Reibekuchen",
    category: "Hauptgericht",
    ingredients: ["800 g Kartoffeln", "1 Zwiebel", "2 Eier", "3 EL Mehl", "Salz", "Öl"],
    instructions: ["Kartoffeln und Zwiebel reiben.", "Flüssigkeit ausdrücken.", "Eier und Mehl unterrühren.", "Kleine Fladen formen.", "In Öl goldbraun braten."]
  },
  {
    id: 17,
    title: "Erbsensuppe",
    category: "Suppe und Eintopf",
    ingredients: ["250 g Schälerbsen", "2 Kartoffeln", "2 Möhren", "1 Zwiebel", "1 Liter Gemüsebrühe"],
    instructions: ["Gemüse würfeln.", "Zwiebel anbraten.", "Erbsen und Brühe hinzufügen.", "Köcheln lassen, bis die Erbsen weich sind.", "Gemüse hinzufügen und fertig garen."]
  },
  {
    id: 18,
    title: "Dampfnudeln",
    category: "Dessert",
    ingredients: ["500 g Mehl", "250 ml Milch", "1 Päckchen Trockenhefe", "50 g Zucker", "50 g Butter"],
    instructions: ["Hefe mit lauwarmer Milch und Zucker verrühren.", "Mehl hinzufügen und Teig kneten.", "Teig gehen lassen.", "Dampfnudeln formen.", "In einem Topf mit Milch und Butter zugedeckt garen."]
  },
  {
    id: 19,
    title: "Frankfurter Grüne Soße",
    category: "Beilage",
    ingredients: ["200 g Kräutermischung für Grüne Soße", "200 g Schmand", "150 g Joghurt", "2 Eier", "Zitronensaft"],
    instructions: ["Eier hart kochen.", "Kräuter fein hacken.", "Schmand und Joghurt verrühren.", "Kräuter unterheben.", "Mit Zitronensaft abschmecken und mit Eiern servieren."]
  },
  {
    id: 20,
    title: "Milchreis mit Zimt und Zucker",
    category: "Dessert",
    ingredients: ["200 g Milchreis", "1 Liter Milch", "2 EL Zucker", "1 Prise Salz", "Zimt"],
    instructions: ["Milch mit Salz erhitzen.", "Reis einrühren.", "Bei niedriger Hitze unter Rühren garen.", "Zucker hinzufügen.", "Mit Zimt servieren."]
  }

];

module.exports = germanRecipes;
