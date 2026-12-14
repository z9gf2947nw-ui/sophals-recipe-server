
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

  ,
  {
    id: 21,
    title: "Sauerbraten",
    category: "Hauptgericht",
    ingredients: ["800 g Rinderbraten", "2 Möhren", "1 Zwiebel", "500 ml Gemüsebrühe", "100 ml Essig", "2 Lorbeerblätter"],
    instructions: ["Fleisch nach Wunsch vorher in einer Essig-Gewürz-Marinade ziehen lassen.", "Gemüse schneiden.", "Fleisch rundherum anbraten.", "Gemüse und Brühe hinzufügen.", "Zugedeckt schmoren, bis das Fleisch zart ist."]
  },
  {
    id: 22,
    title: "Zwiebelkuchen",
    category: "Hauptgericht",
    ingredients: ["1 runder Hefeteig", "500 g Zwiebeln", "150 g Schmand", "2 Eier", "100 g Speckwürfel", "Salz und Pfeffer"],
    instructions: ["Teig in eine Form legen.", "Zwiebeln schneiden und weich dünsten.", "Schmand und Eier verrühren.", "Zwiebeln und Speck auf dem Teig verteilen.", "Guss darübergeben und backen."]
  },
  {
    id: 23,
    title: "Schupfnudeln mit Sauerkraut",
    category: "Hauptgericht",
    ingredients: ["500 g Schupfnudeln", "400 g Sauerkraut", "1 Zwiebel", "1 EL Butter", "Pfeffer"],
    instructions: ["Zwiebel würfeln.", "Butter erhitzen und Zwiebel anbraten.", "Sauerkraut hinzufügen und erwärmen.", "Schupfnudeln separat goldbraun braten.", "Alles zusammen servieren."]
  },
  {
    id: 24,
    title: "Bayerischer Kartoffelsalat",
    category: "Salat",
    ingredients: ["800 g Kartoffeln", "1 Zwiebel", "200 ml Gemüsebrühe", "3 EL Essig", "3 EL Öl", "Senf"],
    instructions: ["Kartoffeln kochen und in Scheiben schneiden.", "Zwiebel fein würfeln.", "Brühe mit Essig und Senf verrühren.", "Über die Kartoffeln geben.", "Öl hinzufügen und ziehen lassen."]
  },
  {
    id: 25,
    title: "Spinatknödel",
    category: "Hauptgericht",
    ingredients: ["300 g Blattspinat", "250 g Knödelbrot", "150 ml Milch", "2 Eier", "50 g geriebener Käse"],
    instructions: ["Spinat auftauen und ausdrücken.", "Knödelbrot mit Milch einweichen.", "Spinat, Eier und Käse hinzufügen.", "Knödel formen.", "In siedendem Salzwasser gar ziehen lassen."]
  },
  {
    id: 26,
    title: "Eier in Senfsoße",
    category: "Hauptgericht",
    ingredients: ["6 Eier", "30 g Butter", "30 g Mehl", "400 ml Milch", "2 EL Senf", "Salz"],
    instructions: ["Eier hart kochen.", "Butter schmelzen.", "Mehl einrühren.", "Milch nach und nach hinzufügen.", "Senf einrühren und mit den Eiern servieren."]
  },
  {
    id: 27,
    title: "Rote-Bete-Suppe",
    category: "Suppe und Eintopf",
    ingredients: ["500 g Rote Bete", "2 Kartoffeln", "1 Möhre", "1 Zwiebel", "1 Liter Gemüsebrühe"],
    instructions: ["Gemüse schälen und würfeln.", "Zwiebel anschwitzen.", "Restliches Gemüse hinzufügen.", "Mit Brühe aufgießen und weich kochen.", "Nach Wunsch pürieren."]
  },
  {
    id: 28,
    title: "Berliner Pfannkuchen",
    category: "Dessert",
    ingredients: ["500 g Mehl", "250 ml Milch", "1 Päckchen Trockenhefe", "60 g Zucker", "2 Eier", "Konfitüre"],
    instructions: ["Hefe mit Milch und Zucker verrühren.", "Mehl und Eier hinzufügen.", "Teig gehen lassen.", "Teigstücke formen und backen.", "Mit Konfitüre füllen."]
  },
  {
    id: 29,
    title: "Bienenstich",
    category: "Kuchen",
    ingredients: ["300 g Mehl", "150 ml Milch", "1 Päckchen Trockenhefe", "80 g Zucker", "100 g Butter", "100 g gehobelte Mandeln", "Vanillepudding"],
    instructions: ["Hefeteig herstellen und gehen lassen.", "Auf einem Blech verteilen.", "Mandeln mit Butter und Zucker erhitzen.", "Mandelmasse auf dem Teig verteilen.", "Backen, abkühlen lassen und mit Pudding füllen."]
  },
  {
    id: 30,
    title: "Rote Grütze",
    category: "Dessert",
    ingredients: ["300 g Erdbeeren", "200 g Himbeeren", "200 g Kirschen", "400 ml Fruchtsaft", "2 EL Speisestärke", "Zucker"],
    instructions: ["Obst waschen und vorbereiten.", "Saft erhitzen.", "Speisestärke mit etwas kaltem Saft anrühren.", "In den heißen Saft geben und eindicken lassen.", "Obst unterheben und abkühlen lassen."]
  }

];

module.exports = germanRecipes;
