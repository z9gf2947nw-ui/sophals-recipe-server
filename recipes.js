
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

,
{
  id: 31,
  title: "Schnitzel mit Kartoffelsalat",
  category: "Hauptgericht",
  ingredients: [
    "4 Schweineschnitzel",
    "2 Eier",
    "100 g Mehl",
    "150 g Semmelbrösel",
    "Salz und Pfeffer",
    "Öl zum Braten",
    "800 g Kartoffeln",
    "1 kleine Zwiebel",
    "200 ml Gemüsebrühe",
    "3 EL Essig",
    "2 EL Öl"
  ],
  instructions: [
    "Kartoffeln kochen, abkühlen lassen und in Scheiben schneiden.",
    "Zwiebel klein schneiden und mit warmer Gemüsebrühe, Essig und Öl verrühren.",
    "Die Marinade über die Kartoffeln geben und vorsichtig vermischen.",
    "Schnitzel würzen und nacheinander in Mehl, Ei und Semmelbröseln wenden.",
    "In einer Pfanne mit Öl goldbraun braten und vollständig durchgaren.",
    "Mit Kartoffelsalat servieren."
  ]
},
{
  id: 32,
  title: "Gefüllte Paprika mit Reis",
  category: "Hauptgericht",
  ingredients: [
    "4 große Paprika",
    "200 g Reis",
    "300 g Rinderhackfleisch",
    "1 Zwiebel",
    "400 g passierte Tomaten",
    "1 EL Tomatenmark",
    "Salz und Pfeffer",
    "1 TL Paprikapulver"
  ],
  instructions: [
    "Reis nach Packungsanleitung kochen.",
    "Zwiebel klein schneiden und mit Hackfleisch anbraten, bis das Fleisch vollständig durchgegart ist.",
    "Reis und Gewürze untermischen.",
    "Paprika waschen, Deckel abschneiden und Kerne entfernen.",
    "Paprika mit der Reismischung füllen.",
    "Passierte Tomaten mit Tomatenmark verrühren und in eine Auflaufform geben.",
    "Paprika hineinstellen und bei 180 °C etwa 35 bis 40 Minuten backen, bis sie weich sind."
  ]
},
{
  id: 33,
  title: "Bratkartoffeln mit Spiegelei",
  category: "Hauptgericht",
  ingredients: [
    "800 g festkochende Kartoffeln",
    "1 Zwiebel",
    "4 Eier",
    "2 EL Öl",
    "Salz und Pfeffer",
    "1 TL Paprikapulver",
    "Frische Petersilie"
  ],
  instructions: [
    "Kartoffeln kochen, abkühlen lassen und in Scheiben schneiden.",
    "Zwiebel klein schneiden.",
    "Öl in einer Pfanne erhitzen und Kartoffeln goldbraun braten.",
    "Zwiebel dazugeben und kurz mitbraten.",
    "Mit Salz, Pfeffer und Paprikapulver würzen.",
    "Eier in einer zweiten Pfanne als Spiegeleier braten.",
    "Mit Petersilie bestreuen und zusammen servieren."
  ]
},
{
  id: 34,
  title: "Hühnerfrikassee",
  category: "Hauptgericht",
  ingredients: [
    "400 g Hähnchenbrust",
    "2 Karotten",
    "150 g Erbsen",
    "200 g Champignons",
    "500 ml Gemüsebrühe",
    "200 ml Milch",
    "2 EL Mehl",
    "1 EL Butter",
    "Salz und Pfeffer",
    "1 Spritzer Zitronensaft"
  ],
  instructions: [
    "Hähnchenbrust in der Gemüsebrühe vollständig garen.",
    "Fleisch herausnehmen und in kleine Stücke schneiden.",
    "Karotten und Champignons klein schneiden.",
    "Butter schmelzen, Mehl einrühren und nach und nach Brühe und Milch dazugeben.",
    "Gemüse hinzufügen und köcheln lassen, bis es weich ist.",
    "Hähnchen und Erbsen dazugeben und vollständig erhitzen.",
    "Mit Salz, Pfeffer und Zitronensaft abschmecken."
  ]
},
{
  id: 35,
  title: "Gemüseauflauf mit Käse",
  category: "Hauptgericht",
  ingredients: [
    "2 Zucchini",
    "2 Karotten",
    "1 Brokkoli",
    "200 ml Sahne",
    "150 g geriebener Käse",
    "2 Eier",
    "Salz und Pfeffer",
    "Muskat"
  ],
  instructions: [
    "Gemüse waschen und in kleine Stücke schneiden.",
    "Brokkoli kurz in kochendem Wasser vorgaren.",
    "Gemüse in eine Auflaufform geben.",
    "Sahne und Eier verrühren und würzen.",
    "Die Mischung über das Gemüse gießen.",
    "Käse darüberstreuen.",
    "Bei 180 °C etwa 30 Minuten backen, bis das Gemüse gar und der Käse goldbraun ist."
  ]
},
{
  id: 36,
  title: "Hackbraten mit Kartoffelpüree",
  category: "Hauptgericht",
  ingredients: [
    "500 g Rinderhackfleisch",
    "1 Ei",
    "1 Zwiebel",
    "2 EL Semmelbrösel",
    "1 TL Senf",
    "Salz und Pfeffer",
    "800 g Kartoffeln",
    "150 ml Milch",
    "30 g Butter"
  ],
  instructions: [
    "Zwiebel klein schneiden.",
    "Hackfleisch mit Ei, Zwiebel, Semmelbröseln, Senf und Gewürzen vermischen.",
    "Zu einem Laib formen und in eine Auflaufform legen.",
    "Bei 180 °C etwa 45 bis 55 Minuten backen, bis der Hackbraten vollständig durchgegart ist.",
    "Kartoffeln schälen, würfeln und weich kochen.",
    "Abgießen und mit Milch und Butter zerstampfen.",
    "Hackbraten mit Kartoffelpüree servieren."
  ]
},
{
  id: 37,
  title: "Käsesuppe mit Lauch",
  category: "Suppe und Eintopf",
  ingredients: [
    "2 Stangen Lauch",
    "300 g Rinderhackfleisch",
    "750 ml Gemüsebrühe",
    "200 g Schmelzkäse",
    "100 ml Sahne",
    "1 Zwiebel",
    "Salz und Pfeffer"
  ],
  instructions: [
    "Lauch waschen und in Ringe schneiden.",
    "Zwiebel klein schneiden.",
    "Hackfleisch in einem großen Topf vollständig durchbraten.",
    "Zwiebel und Lauch dazugeben und kurz mitbraten.",
    "Gemüsebrühe angießen und etwa 15 Minuten köcheln lassen.",
    "Schmelzkäse und Sahne einrühren.",
    "Noch einige Minuten erhitzen und abschmecken."
  ]
},
{
  id: 38,
  title: "Tomatensuppe mit Reis",
  category: "Suppe und Eintopf",
  ingredients: [
    "500 g passierte Tomaten",
    "700 ml Gemüsebrühe",
    "100 g Reis",
    "1 Zwiebel",
    "1 EL Tomatenmark",
    "1 TL Zucker",
    "Salz und Pfeffer",
    "Basilikum"
  ],
  instructions: [
    "Reis nach Packungsanleitung kochen.",
    "Zwiebel klein schneiden und in einem Topf glasig dünsten.",
    "Tomatenmark einrühren.",
    "Passierte Tomaten und Gemüsebrühe dazugeben.",
    "Etwa 15 Minuten köcheln lassen.",
    "Mit Zucker, Salz und Pfeffer abschmecken.",
    "Reis unterrühren und mit Basilikum servieren."
  ]
},
{
  id: 39,
  title: "Gurkensalat mit Dill",
  category: "Salat",
  ingredients: [
    "2 Salatgurken",
    "150 g Naturjoghurt",
    "1 EL Essig",
    "1 TL Zucker",
    "1 EL gehackter Dill",
    "Salz und Pfeffer"
  ],
  instructions: [
    "Gurken waschen und in dünne Scheiben schneiden.",
    "Joghurt mit Essig, Zucker, Dill, Salz und Pfeffer verrühren.",
    "Dressing über die Gurken geben.",
    "Alles vermischen und vor dem Servieren kurz ziehen lassen."
  ]
},
{
  id: 40,
  title: "Grießbrei mit Zimt und Zucker",
  category: "Dessert",
  ingredients: [
    "500 ml Milch",
    "60 g Weichweizengrieß",
    "1 EL Zucker",
    "1 TL Vanillezucker",
    "1 Prise Salz",
    "Zimt und Zucker zum Bestreuen"
  ],
  instructions: [
    "Milch mit Zucker, Vanillezucker und Salz erhitzen.",
    "Grieß unter ständigem Rühren einrieseln lassen.",
    "Bei niedriger Hitze einige Minuten quellen lassen, bis der Brei cremig ist.",
    "In Schüsseln füllen und mit Zimt und Zucker bestreuen."
  ]
}
  ,
{
  id: 41,
  title: "Rinderhackbällchen in Tomatensoße",
  category: "Hauptgericht",
  ingredients: [
    "500 g Rinderhackfleisch",
    "1 Ei",
    "3 EL Semmelbrösel",
    "1 kleine Zwiebel",
    "500 g passierte Tomaten",
    "1 EL Tomatenmark",
    "1 TL Oregano",
    "Salz und Pfeffer",
    "1 EL Öl"
  ],
  instructions: [
    "Zwiebel fein würfeln.",
    "Hackfleisch mit Ei, Semmelbröseln, der Hälfte der Zwiebel, Salz und Pfeffer vermengen.",
    "Kleine Bällchen formen.",
    "Öl in einer Pfanne erhitzen und die Bällchen rundherum anbraten.",
    "Restliche Zwiebel und Tomatenmark kurz mitbraten.",
    "Passierte Tomaten und Oregano dazugeben.",
    "Bei mittlerer Hitze köcheln lassen, bis die Hackbällchen vollständig durchgegart sind."
  ]
},
{
  id: 42,
  title: "Rahmchampignons mit Semmelknödeln",
  category: "Hauptgericht",
  ingredients: [
    "500 g Champignons",
    "1 Zwiebel",
    "200 ml Sahne",
    "100 ml Gemüsebrühe",
    "1 EL Butter",
    "1 TL Mehl",
    "Salz und Pfeffer",
    "Petersilie",
    "4 fertige Semmelknödel"
  ],
  instructions: [
    "Champignons putzen und in Scheiben schneiden.",
    "Zwiebel würfeln und in Butter glasig dünsten.",
    "Champignons dazugeben und anbraten.",
    "Mehl darüberstreuen und verrühren.",
    "Gemüsebrühe und Sahne angießen.",
    "Einige Minuten köcheln lassen und würzen.",
    "Semmelknödel nach Packungsanleitung zubereiten und mit den Champignons servieren."
  ]
},
{
  id: 43,
  title: "Schinkennudeln",
  category: "Hauptgericht",
  ingredients: [
    "400 g Nudeln",
    "150 g Kochschinken",
    "1 Zwiebel",
    "2 Eier",
    "100 ml Milch",
    "1 EL Öl",
    "Salz und Pfeffer",
    "100 g geriebener Käse"
  ],
  instructions: [
    "Nudeln nach Packungsanleitung kochen und abgießen.",
    "Schinken in kleine Würfel schneiden.",
    "Zwiebel würfeln und in Öl anbraten.",
    "Schinken und Nudeln dazugeben und kurz erhitzen.",
    "Eier mit Milch, Salz und Pfeffer verrühren.",
    "Eimischung über die Nudeln geben und unter Rühren vollständig stocken lassen.",
    "Mit Käse bestreuen und servieren."
  ]
},
{
  id: 44,
  title: "Ofenkartoffeln mit Kräuterquark",
  category: "Hauptgericht",
  ingredients: [
    "4 große Kartoffeln",
    "250 g Quark",
    "100 g Naturjoghurt",
    "1 EL gehackter Schnittlauch",
    "1 EL gehackte Petersilie",
    "Salz und Pfeffer",
    "1 EL Öl"
  ],
  instructions: [
    "Backofen auf 200 °C vorheizen.",
    "Kartoffeln gründlich waschen und rundherum mit einer Gabel einstechen.",
    "Kartoffeln mit etwas Öl einreiben.",
    "Auf einem Blech etwa 50 bis 60 Minuten backen, bis sie weich sind.",
    "Quark mit Joghurt und Kräutern verrühren.",
    "Mit Salz und Pfeffer abschmecken.",
    "Kartoffeln aufschneiden und mit Kräuterquark servieren."
  ]
},
{
  id: 45,
  title: "Bauernomelett",
  category: "Hauptgericht",
  ingredients: [
    "6 Eier",
    "300 g gekochte Kartoffeln",
    "1 Paprika",
    "1 kleine Zwiebel",
    "2 EL Milch",
    "1 EL Öl",
    "Salz und Pfeffer",
    "Schnittlauch"
  ],
  instructions: [
    "Kartoffeln in Scheiben schneiden.",
    "Paprika und Zwiebel klein würfeln.",
    "Öl in einer Pfanne erhitzen und Kartoffeln, Paprika und Zwiebel anbraten.",
    "Eier mit Milch, Salz und Pfeffer verquirlen.",
    "Eimischung über das Gemüse gießen.",
    "Bei niedriger Hitze stocken lassen.",
    "Mit Schnittlauch bestreuen und servieren."
  ]
},
{
  id: 46,
  title: "Möhrensuppe mit Kartoffeln",
  category: "Suppe und Eintopf",
  ingredients: [
    "500 g Möhren",
    "300 g Kartoffeln",
    "1 Zwiebel",
    "800 ml Gemüsebrühe",
    "100 ml Sahne",
    "1 EL Öl",
    "Salz und Pfeffer",
    "Petersilie"
  ],
  instructions: [
    "Möhren und Kartoffeln schälen und würfeln.",
    "Zwiebel klein schneiden und in Öl glasig dünsten.",
    "Möhren und Kartoffeln dazugeben.",
    "Gemüsebrühe angießen und etwa 20 Minuten köcheln lassen.",
    "Suppe fein pürieren.",
    "Sahne einrühren und mit Salz und Pfeffer abschmecken.",
    "Mit Petersilie servieren."
  ]
},
{
  id: 47,
  title: "Nudelsalat mit Erbsen und Mais",
  category: "Salat",
  ingredients: [
    "300 g Nudeln",
    "100 g Erbsen",
    "100 g Mais",
    "1 Paprika",
    "150 g Naturjoghurt",
    "2 EL Mayonnaise",
    "1 TL Senf",
    "Salz und Pfeffer"
  ],
  instructions: [
    "Nudeln nach Packungsanleitung kochen und abkühlen lassen.",
    "Erbsen kurz garen und abkühlen lassen.",
    "Paprika klein würfeln.",
    "Joghurt, Mayonnaise und Senf verrühren.",
    "Nudeln, Erbsen, Mais und Paprika dazugeben.",
    "Alles vermischen und mit Salz und Pfeffer abschmecken.",
    "Bis zum Servieren kühl stellen."
  ]
},
{
  id: 48,
  title: "Apfelmus mit Vanille",
  category: "Dessert",
  ingredients: [
    "1 kg Äpfel",
    "100 ml Wasser",
    "2 EL Zucker",
    "1 TL Vanillezucker",
    "1 TL Zitronensaft",
    "1 Prise Zimt"
  ],
  instructions: [
    "Äpfel schälen, entkernen und klein schneiden.",
    "Apfelstücke mit Wasser und Zitronensaft in einen Topf geben.",
    "Bei niedriger bis mittlerer Hitze etwa 15 bis 20 Minuten weich kochen.",
    "Zucker, Vanillezucker und Zimt dazugeben.",
    "Mit einem Pürierstab fein pürieren oder stückig lassen.",
    "Abkühlen lassen und servieren."
  ]
},
{
  id: 49,
  title: "Quarkkeulchen",
  category: "Dessert",
  ingredients: [
    "250 g Quark",
    "300 g gekochte Kartoffeln",
    "1 Ei",
    "80 g Mehl",
    "2 EL Zucker",
    "1 TL Vanillezucker",
    "1 Prise Salz",
    "Öl zum Braten",
    "Apfelmus zum Servieren"
  ],
  instructions: [
    "Gekochte Kartoffeln fein zerstampfen.",
    "Mit Quark, Ei, Mehl, Zucker, Vanillezucker und Salz vermengen.",
    "Aus der Masse kleine flache Küchlein formen.",
    "Etwas Öl in einer Pfanne erhitzen.",
    "Küchlein bei mittlerer Hitze von beiden Seiten goldbraun braten.",
    "Mit Apfelmus servieren."
  ]
},
{
  id: 50,
  title: "Streuselkuchen vom Blech",
  category: "Kuchen",
  ingredients: [
    "400 g Mehl",
    "200 g Zucker",
    "200 g Butter",
    "1 Ei",
    "1 Päckchen Backpulver",
    "1 Päckchen Vanillezucker",
    "150 g Mehl für die Streusel",
    "100 g Butter für die Streusel",
    "100 g Zucker für die Streusel"
  ],
  instructions: [
    "Backofen auf 180 °C vorheizen.",
    "400 g Mehl mit 100 g Zucker, Backpulver, Vanillezucker, Ei und 200 g Butter zu einem Teig verkneten.",
    "Teig auf einem gefetteten Backblech verteilen.",
    "Für die Streusel 150 g Mehl, 100 g Butter und 100 g Zucker verkneten.",
    "Streusel gleichmäßig auf dem Teig verteilen.",
    "Etwa 25 bis 30 Minuten backen, bis der Kuchen goldbraun ist.",
    "Abkühlen lassen und in Stücke schneiden."
  ]
}
  ,
{
  id: 51,
  title: "Schweinebraten mit Knödeln",
  category: "Hauptgericht",
  ingredients: [
    "800 g Schweinebraten",
    "2 Zwiebeln",
    "2 Karotten",
    "500 ml Gemüsebrühe",
    "1 EL Tomatenmark",
    "1 TL Paprikapulver",
    "Salz und Pfeffer",
    "1 EL Öl",
    "4 Kartoffelknödel"
  ],
  instructions: [
    "Backofen auf 180 °C vorheizen.",
    "Fleisch mit Salz, Pfeffer und Paprikapulver würzen.",
    "Öl in einem Bräter erhitzen und das Fleisch rundherum anbraten.",
    "Zwiebeln und Karotten grob schneiden und dazugeben.",
    "Tomatenmark einrühren und mit Gemüsebrühe aufgießen.",
    "Im Ofen etwa 90 Minuten schmoren, bis das Fleisch vollständig durchgegart und zart ist.",
    "Knödel nach Packungsanleitung zubereiten und mit dem Braten servieren."
  ]
},
{
  id: 52,
  title: "Gemüselasagne",
  category: "Hauptgericht",
  ingredients: [
    "9 Lasagneplatten",
    "1 Zucchini",
    "1 Karotte",
    "1 Paprika",
    "400 g passierte Tomaten",
    "200 g geriebener Käse",
    "200 ml Milch",
    "20 g Butter",
    "20 g Mehl",
    "Salz und Pfeffer"
  ],
  instructions: [
    "Gemüse klein würfeln.",
    "Gemüse in einer Pfanne kurz anbraten.",
    "Passierte Tomaten dazugeben und würzen.",
    "Butter schmelzen, Mehl einrühren und nach und nach Milch dazugeben.",
    "Soße unter Rühren cremig köcheln lassen.",
    "Gemüsesoße, Lasagneplatten und helle Soße abwechselnd in eine Auflaufform schichten.",
    "Mit Käse bestreuen und bei 180 °C etwa 35 bis 40 Minuten backen, bis die Platten weich sind."
  ]
},
{
  id: 53,
  title: "Kohlrouladen mit Kartoffeln",
  category: "Hauptgericht",
  ingredients: [
    "8 große Weißkohlblätter",
    "400 g Rinderhackfleisch",
    "1 Ei",
    "2 EL Semmelbrösel",
    "1 Zwiebel",
    "400 ml Gemüsebrühe",
    "1 EL Tomatenmark",
    "Salz und Pfeffer",
    "600 g Kartoffeln"
  ],
  instructions: [
    "Kohlblätter vorsichtig ablösen und kurz in kochendem Wasser blanchieren.",
    "Zwiebel klein schneiden.",
    "Hackfleisch mit Ei, Semmelbröseln, Zwiebel, Salz und Pfeffer vermischen.",
    "Füllung auf die Kohlblätter geben und die Blätter zu Rouladen aufrollen.",
    "Rouladen mit Küchengarn oder geeigneten Rouladennadeln fixieren.",
    "In einem Topf rundherum anbraten.",
    "Tomatenmark und Gemüsebrühe dazugeben und zugedeckt etwa 40 Minuten schmoren, bis die Füllung vollständig durchgegart ist.",
    "Kartoffeln kochen und dazu servieren."
  ]
},
{
  id: 54,
  title: "Bunte Gemüsepfanne mit Reis",
  category: "Hauptgericht",
  ingredients: [
    "200 g Reis",
    "1 Zucchini",
    "1 Paprika",
    "2 Karotten",
    "150 g Erbsen",
    "1 Zwiebel",
    "2 EL Öl",
    "Salz und Pfeffer",
    "1 TL Paprikapulver"
  ],
  instructions: [
    "Reis nach Packungsanleitung kochen.",
    "Gemüse waschen und klein schneiden.",
    "Öl in einer großen Pfanne erhitzen.",
    "Zwiebel und Karotten einige Minuten anbraten.",
    "Paprika, Zucchini und Erbsen dazugeben.",
    "Gemüse garen, bis es weich, aber noch bissfest ist.",
    "Mit Salz, Pfeffer und Paprikapulver würzen und mit Reis servieren."
  ]
},
{
  id: 55,
  title: "Kohlrabisuppe",
  category: "Suppe und Eintopf",
  ingredients: [
    "2 Kohlrabi",
    "2 Kartoffeln",
    "1 Zwiebel",
    "800 ml Gemüsebrühe",
    "100 ml Sahne",
    "1 EL Butter",
    "Salz und Pfeffer",
    "Muskat",
    "Petersilie"
  ],
  instructions: [
    "Kohlrabi und Kartoffeln schälen und würfeln.",
    "Zwiebel klein schneiden.",
    "Butter in einem Topf schmelzen und die Zwiebel glasig dünsten.",
    "Kohlrabi und Kartoffeln dazugeben.",
    "Gemüsebrühe angießen und etwa 20 Minuten köcheln lassen.",
    "Sahne einrühren und einen Teil der Suppe pürieren.",
    "Mit Salz, Pfeffer und Muskat abschmecken und Petersilie darüberstreuen."
  ]
},
{
  id: 56,
  title: "Kartoffelgratin",
  category: "Kartoffelgericht",
  ingredients: [
    "1 kg Kartoffeln",
    "250 ml Sahne",
    "150 ml Milch",
    "150 g geriebener Käse",
    "1 Knoblauchzehe",
    "Salz und Pfeffer",
    "Muskat",
    "Butter für die Form"
  ],
  instructions: [
    "Backofen auf 180 °C vorheizen.",
    "Kartoffeln schälen und in dünne Scheiben schneiden.",
    "Auflaufform mit Butter einfetten und mit Knoblauch ausreiben.",
    "Kartoffelscheiben in die Form schichten.",
    "Sahne und Milch mit Salz, Pfeffer und Muskat verrühren.",
    "Mischung über die Kartoffeln gießen und Käse darüberstreuen.",
    "Etwa 50 bis 60 Minuten backen, bis die Kartoffeln weich sind und die Oberfläche goldbraun ist."
  ]
},
{
  id: 57,
  title: "Spaghetti mit Tomatensoße",
  category: "Hauptgericht",
  ingredients: [
    "400 g Spaghetti",
    "500 g passierte Tomaten",
    "1 Zwiebel",
    "1 Knoblauchzehe",
    "1 EL Tomatenmark",
    "1 EL Olivenöl",
    "1 TL Oregano",
    "Salz und Pfeffer",
    "30 g geriebener Parmesan"
  ],
  instructions: [
    "Spaghetti nach Packungsanleitung kochen.",
    "Zwiebel und Knoblauch klein schneiden.",
    "Olivenöl in einem Topf erhitzen und beides glasig dünsten.",
    "Tomatenmark einrühren.",
    "Passierte Tomaten und Oregano dazugeben.",
    "Soße etwa 15 Minuten köcheln lassen und abschmecken.",
    "Spaghetti mit Tomatensoße und Parmesan servieren."
  ]
},
{
  id: 58,
  title: "Milchbrötchen",
  category: "Gebäck",
  ingredients: [
    "500 g Mehl",
    "250 ml lauwarme Milch",
    "1 Päckchen Trockenhefe",
    "60 g Zucker",
    "60 g weiche Butter",
    "1 Ei",
    "1 Prise Salz"
  ],
  instructions: [
    "Mehl, Trockenhefe, Zucker und Salz vermischen.",
    "Milch, Butter und Ei dazugeben.",
    "Alles zu einem glatten Teig verkneten.",
    "Abgedeckt etwa 60 Minuten gehen lassen.",
    "Teig in kleine Brötchen teilen und auf ein Backblech legen.",
    "Noch einmal 20 Minuten gehen lassen.",
    "Bei 180 °C etwa 15 bis 20 Minuten goldbraun backen."
  ]
},
{
  id: 59,
  title: "Vanillepudding selbst gemacht",
  category: "Dessert",
  ingredients: [
    "500 ml Milch",
    "40 g Speisestärke",
    "40 g Zucker",
    "1 Päckchen Vanillezucker",
    "1 Eigelb"
  ],
  instructions: [
    "Etwa 100 ml Milch abnehmen und mit Speisestärke, Zucker, Vanillezucker und Eigelb glatt rühren.",
    "Restliche Milch in einem Topf erhitzen.",
    "Angerührte Mischung unter ständigem Rühren dazugeben.",
    "Kurz aufkochen lassen, bis der Pudding eindickt.",
    "In Schälchen füllen und abkühlen lassen."
  ]
},
{
  id: 60,
  title: "Kirschstreuselkuchen",
  category: "Kuchen",
  ingredients: [
    "350 g Mehl",
    "150 g Zucker",
    "150 g Butter",
    "1 Ei",
    "1 TL Backpulver",
    "1 Päckchen Vanillezucker",
    "1 Glas Sauerkirschen",
    "1 EL Speisestärke",
    "100 g Mehl für die Streusel",
    "70 g Butter für die Streusel",
    "70 g Zucker für die Streusel"
  ],
  instructions: [
    "Backofen auf 180 °C vorheizen.",
    "Kirschen gut abtropfen lassen und mit Speisestärke vermischen.",
    "350 g Mehl, 150 g Zucker, Butter, Ei, Backpulver und Vanillezucker zu einem Teig verkneten.",
    "Teig auf einem Backblech verteilen.",
    "Kirschen darauf verteilen.",
    "Für die Streusel 100 g Mehl, 70 g Butter und 70 g Zucker verkneten.",
    "Streusel über die Kirschen geben.",
    "Etwa 30 bis 35 Minuten backen und abkühlen lassen."
  ]
}
  ,
{
  id: 61,
  title: "Frikadellen mit Kartoffelpüree",
  category: "Hauptgericht",
  ingredients: [
    "500 g gemischtes Hackfleisch",
    "1 Zwiebel",
    "1 Ei",
    "1 altbackenes Brötchen",
    "100 ml Milch",
    "Salz und Pfeffer",
    "1 TL Senf",
    "2 EL Öl",
    "800 g Kartoffeln",
    "150 ml Milch für das Püree",
    "30 g Butter"
  ],
  instructions: [
    "Brötchen in Milch einweichen und anschließend ausdrücken.",
    "Zwiebel fein würfeln.",
    "Hackfleisch mit Brötchen, Zwiebel, Ei, Senf, Salz und Pfeffer vermengen.",
    "Frikadellen formen und in einer Pfanne mit Öl rundherum braten, bis sie vollständig durchgegart sind.",
    "Kartoffeln schälen, würfeln und weich kochen.",
    "Abgießen und mit Milch und Butter zerstampfen.",
    "Frikadellen mit Kartoffelpüree servieren."
  ]
},
{
  id: 62,
  title: "Hähnchengeschnetzeltes mit Reis",
  category: "Hauptgericht",
  ingredients: [
    "400 g Hähnchenbrust",
    "200 g Reis",
    "200 g Champignons",
    "1 Zwiebel",
    "200 ml Sahne",
    "150 ml Gemüsebrühe",
    "1 EL Öl",
    "Salz und Pfeffer",
    "1 TL Paprikapulver"
  ],
  instructions: [
    "Reis nach Packungsanleitung kochen.",
    "Hähnchenbrust in Streifen schneiden.",
    "Champignons putzen und in Scheiben schneiden.",
    "Öl in einer Pfanne erhitzen und das Hähnchen vollständig durchbraten.",
    "Zwiebel und Champignons dazugeben und anbraten.",
    "Gemüsebrühe und Sahne angießen.",
    "Einige Minuten köcheln lassen und würzen.",
    "Mit Reis servieren."
  ]
},
{
  id: 63,
  title: "Zucchinipuffer mit Kräuterquark",
  category: "Hauptgericht",
  ingredients: [
    "2 Zucchini",
    "2 Eier",
    "100 g Mehl",
    "50 g geriebener Käse",
    "Salz und Pfeffer",
    "2 EL Öl",
    "250 g Quark",
    "2 EL Naturjoghurt",
    "Schnittlauch"
  ],
  instructions: [
    "Zucchini grob raspeln und etwas ausdrücken.",
    "Mit Eiern, Mehl, Käse, Salz und Pfeffer vermischen.",
    "Quark mit Joghurt und Schnittlauch verrühren.",
    "Öl in einer Pfanne erhitzen.",
   "Kleine Puffer formen und von beiden Seiten goldbraun braten, bis sie durchgegart sind.",
    "Mit Kräuterquark servieren."
  ]
},
{
  id: 64,
  title: "Weiße-Bohnen-Eintopf",
  category: "Suppe und Eintopf",
  ingredients: [
    "2 Dosen weiße Bohnen",
    "3 Kartoffeln",
    "2 Karotten",
    "1 Stange Lauch",
    "1 Zwiebel",
    "900 ml Gemüsebrühe",
    "1 EL Tomatenmark",
    "1 EL Öl",
    "Salz und Pfeffer",
    "Majoran"
  ],
  instructions: [
    "Kartoffeln und Karotten schälen und würfeln.",
    "Lauch waschen und in Ringe schneiden.",
    "Zwiebel klein schneiden und in Öl glasig dünsten.",
    "Tomatenmark einrühren.",
    "Gemüse und Gemüsebrühe dazugeben.",
    "Etwa 20 Minuten köcheln lassen, bis das Gemüse weich ist.",
    "Bohnen abspülen, dazugeben und weitere 5 Minuten erhitzen.",
    "Mit Salz, Pfeffer und Majoran abschmecken."
  ]
},
{
  id: 65,
  title: "Kürbissuppe mit Kartoffeln",
  category: "Suppe und Eintopf",
  ingredients: [
    "700 g Hokkaidokürbis",
    "2 Kartoffeln",
    "1 Zwiebel",
    "800 ml Gemüsebrühe",
    "100 ml Sahne",
    "1 EL Öl",
    "Salz und Pfeffer",
    "Muskat"
  ],
  instructions: [
    "Kürbis waschen, Kerne entfernen und das Fruchtfleisch würfeln.",
    "Kartoffeln schälen und würfeln.",
    "Zwiebel klein schneiden und in Öl glasig dünsten.",
    "Kürbis und Kartoffeln dazugeben.",
    "Gemüsebrühe angießen und etwa 20 Minuten köcheln lassen.",
    "Alles fein pürieren.",
    "Sahne einrühren und mit Salz, Pfeffer und Muskat abschmecken."
  ]
},
{
  id: 66,
  title: "Schwäbischer Kartoffelsalat mit Brühe",
  category: "Salat",
  ingredients: [
    "1 kg festkochende Kartoffeln",
    "1 kleine Zwiebel",
    "250 ml Gemüsebrühe",
    "3 EL Essig",
    "3 EL Öl",
    "1 TL Senf",
    "Salz und Pfeffer",
    "Schnittlauch"
  ],
  instructions: [
    "Kartoffeln mit Schale kochen und etwas abkühlen lassen.",
    "Kartoffeln pellen und in dünne Scheiben schneiden.",
    "Zwiebel fein würfeln.",
    "Gemüsebrühe erhitzen und mit Essig, Öl und Senf verrühren.",
    "Zwiebel dazugeben und die Marinade über die Kartoffeln gießen.",
    "Vorsichtig vermischen und ziehen lassen.",
    "Mit Salz, Pfeffer und Schnittlauch abschmecken."
  ]
},
{
  id: 67,
  title: "Eierkuchen mit Apfelstücken",
  category: "Dessert",
  ingredients: [
    "200 g Mehl",
    "300 ml Milch",
    "3 Eier",
    "2 Äpfel",
    "1 EL Zucker",
    "1 Päckchen Vanillezucker",
    "1 Prise Salz",
    "Öl zum Braten",
    "Zimt zum Bestreuen"
  ],
  instructions: [
    "Mehl, Milch, Eier, Zucker, Vanillezucker und Salz zu einem glatten Teig verrühren.",
    "Äpfel schälen, entkernen und in kleine Stücke schneiden.",
    "Apfelstücke unter den Teig heben.",
    "Etwas Öl in einer Pfanne erhitzen.",
    "Teig portionsweise hineingeben und die Eierkuchen von beiden Seiten goldbraun backen.",
    "Mit Zimt bestreuen und servieren."
  ]
},
{
  id: 68,
  title: "Schokoladenpudding",
  category: "Dessert",
  ingredients: [
    "500 ml Milch",
    "40 g Speisestärke",
    "30 g Zucker",
    "2 EL Kakaopulver",
    "50 g Zartbitterschokolade",
    "1 Prise Salz"
  ],
  instructions: [
    "Etwa 100 ml Milch mit Speisestärke, Zucker und Kakaopulver glatt rühren.",
    "Restliche Milch in einem Topf erhitzen.",
    "Schokolade darin schmelzen lassen.",
    "Stärkemischung unter ständigem Rühren dazugeben.",
    "Kurz aufkochen lassen, bis der Pudding eindickt.",
    "In Schälchen füllen und abkühlen lassen."
  ]
},
{
  id: 69,
  title: "Apfelkuchen mit Streuseln",
  category: "Kuchen",
  ingredients: [
    "300 g Mehl",
    "150 g Zucker",
    "150 g Butter",
    "1 Ei",
    "1 TL Backpulver",
    "4 Äpfel",
    "1 TL Zimt",
    "100 g Mehl für die Streusel",
    "70 g Butter für die Streusel",
    "70 g Zucker für die Streusel"
  ],
  instructions: [
    "Backofen auf 180 °C vorheizen.",
    "300 g Mehl, 150 g Zucker, Butter, Ei und Backpulver zu einem Teig verkneten.",
    "Teig in eine gefettete Springform drücken.",
    "Äpfel schälen, entkernen und in Stücke schneiden.",
    "Äpfel mit Zimt vermischen und auf dem Teig verteilen.",
    "Für die Streusel 100 g Mehl, 70 g Butter und 70 g Zucker verkneten.",
    "Streusel über die Äpfel geben.",
    "Etwa 40 bis 45 Minuten backen und abkühlen lassen."
  ]
},
{
  id: 70,
  title: "Marmorkuchen",
  category: "Kuchen",
  ingredients: [
    "250 g weiche Butter",
    "200 g Zucker",
    "4 Eier",
    "350 g Mehl",
    "1 Päckchen Backpulver",
    "150 ml Milch",
    "2 EL Kakaopulver",
    "1 Päckchen Vanillezucker"
  ],
  instructions: [
    "Backofen auf 180 °C vorheizen.",
    "Butter, Zucker und Vanillezucker cremig rühren.",
    "Eier einzeln unterrühren.",
    "Mehl und Backpulver mischen und abwechselnd mit der Milch unterrühren.",
    "Etwa zwei Drittel des Teigs in eine gefettete Gugelhupfform geben.",
    "Kakao unter den restlichen Teig rühren und darauf verteilen.",
    "Mit einer Gabel spiralförmig durch den Teig ziehen.",
    "Etwa 45 bis 55 Minuten backen und mit einem Holzstäbchen prüfen, ob der Kuchen durchgebacken ist.",
    "Abkühlen lassen und aus der Form lösen."
  ]
}
  ,
{
  id: 71,
  title: "Gulasch mit Nudeln",
  category: "Hauptgericht",
  ingredients: [
    "600 g Rindergulasch",
    "2 Zwiebeln",
    "1 Paprika",
    "2 EL Tomatenmark",
    "500 ml Gemüsebrühe",
    "1 EL Öl",
    "1 TL Paprikapulver",
    "Salz und Pfeffer",
    "300 g Nudeln"
  ],
  instructions: [
    "Zwiebeln und Paprika klein schneiden.",
    "Öl in einem Topf erhitzen und das Fleisch portionsweise anbraten.",
    "Zwiebeln und Paprika dazugeben.",
    "Tomatenmark und Paprikapulver einrühren.",
    "Gemüsebrühe angießen und zugedeckt etwa 90 Minuten schmoren, bis das Fleisch zart und vollständig gar ist.",
    "Nudeln nach Packungsanleitung kochen.",
    "Gulasch abschmecken und mit Nudeln servieren."
  ]
},
{
  id: 72,
  title: "Schupfnudeln mit Gemüse",
  category: "Hauptgericht",
  ingredients: [
    "500 g Schupfnudeln",
    "1 Zucchini",
    "1 Paprika",
    "150 g Champignons",
    "1 Zwiebel",
    "2 EL Öl",
    "Salz und Pfeffer",
    "1 TL Paprikapulver"
  ],
  instructions: [
    "Gemüse waschen und klein schneiden.",
    "Zwiebel würfeln.",
    "Öl in einer großen Pfanne erhitzen.",
    "Zwiebel und Gemüse anbraten, bis es weich ist.",
    "Schupfnudeln dazugeben und goldbraun braten.",
    "Mit Salz, Pfeffer und Paprikapulver würzen.",
    "Warm servieren."
  ]
},
{
  id: 73,
  title: "Rahmspinat mit Kartoffeln und Ei",
  category: "Hauptgericht",
  ingredients: [
    "600 g Kartoffeln",
    "500 g Blattspinat",
    "150 ml Sahne",
    "1 Zwiebel",
    "1 EL Butter",
    "4 Eier",
    "Salz und Pfeffer",
    "Muskat"
  ],
  instructions: [
    "Kartoffeln schälen und in Salzwasser weich kochen.",
    "Zwiebel klein schneiden und in Butter glasig dünsten.",
    "Spinat dazugeben und zusammenfallen lassen.",
    "Sahne einrühren und einige Minuten köcheln lassen.",
    "Mit Salz, Pfeffer und Muskat abschmecken.",
    "Eier in kochendem Wasser etwa 8 bis 10 Minuten hart kochen und anschließend abschrecken.",
    "Eier pellen und mit Spinat und Kartoffeln servieren."
  ]
},
{
  id: 74,
  title: "Linsensuppe mit Gemüse",
  category: "Suppe und Eintopf",
  ingredients: [
    "250 g braune Linsen",
    "2 Karotten",
    "2 Kartoffeln",
    "1 Stange Lauch",
    "1 Zwiebel",
    "1 l Gemüsebrühe",
    "1 EL Öl",
    "1 EL Essig",
    "Salz und Pfeffer"
  ],
  instructions: [
    "Linsen nach Packungsanleitung vorbereiten.",
    "Karotten und Kartoffeln würfeln.",
    "Lauch in Ringe und Zwiebel in kleine Würfel schneiden.",
    "Zwiebel in Öl glasig dünsten.",
    "Gemüse, Linsen und Gemüsebrühe dazugeben.",
    "Je nach Linsensorte etwa 30 bis 40 Minuten köcheln lassen, bis alles weich ist.",
    "Mit Essig, Salz und Pfeffer abschmecken."
  ]
},
{
  id: 75,
  title: "Blumenkohlsuppe",
  category: "Suppe und Eintopf",
  ingredients: [
    "1 Blumenkohl",
    "2 Kartoffeln",
    "1 Zwiebel",
    "800 ml Gemüsebrühe",
    "100 ml Sahne",
    "1 EL Butter",
    "Salz und Pfeffer",
    "Muskat"
  ],
  instructions: [
    "Blumenkohl waschen und in Röschen teilen.",
    "Kartoffeln schälen und würfeln.",
    "Zwiebel klein schneiden und in Butter glasig dünsten.",
    "Blumenkohl, Kartoffeln und Gemüsebrühe dazugeben.",
    "Etwa 20 Minuten köcheln lassen, bis das Gemüse weich ist.",
    "Suppe pürieren und Sahne einrühren.",
    "Mit Salz, Pfeffer und Muskat abschmecken."
  ]
},
{
  id: 76,
  title: "Karottensalat mit Apfel",
  category: "Salat",
  ingredients: [
    "4 Karotten",
    "1 Apfel",
    "2 EL Zitronensaft",
    "1 EL Honig",
    "2 EL Naturjoghurt"
  ],
  instructions: [
    "Karotten schälen und fein raspeln.",
    "Apfel waschen, entkernen und ebenfalls raspeln.",
    "Zitronensaft, Honig und Joghurt verrühren.",
    "Dressing mit Karotten und Apfel vermischen.",
    "Kurz durchziehen lassen und servieren."
  ]
},
{
  id: 77,
  title: "Rhabarberkompott",
  category: "Dessert",
  ingredients: [
    "500 g Rhabarber",
    "100 ml Wasser",
    "80 g Zucker",
    "1 Päckchen Vanillezucker",
    "1 TL Zitronensaft"
  ],
  instructions: [
    "Rhabarber waschen, Enden abschneiden und in Stücke schneiden.",
    "Mit Wasser, Zucker und Vanillezucker in einen Topf geben.",
    "Bei mittlerer Hitze etwa 10 bis 15 Minuten köcheln lassen, bis der Rhabarber weich ist.",
    "Zitronensaft einrühren.",
    "Abkühlen lassen und servieren."
  ]
},
{
  id: 78,
  title: "Arme Ritter",
  category: "Dessert",
  ingredients: [
    "6 Scheiben altbackenes Weißbrot",
    "2 Eier",
    "200 ml Milch",
    "1 Päckchen Vanillezucker",
    "1 TL Zucker",
    "1 Prise Zimt",
    "Butter zum Braten"
  ],
  instructions: [
    "Eier, Milch, Vanillezucker und Zucker in einem tiefen Teller verquirlen.",
    "Brotscheiben kurz in der Mischung wenden.",
    "Butter in einer Pfanne erhitzen.",
    "Brotscheiben von beiden Seiten goldbraun braten.",
    "Mit Zimt bestreuen und warm servieren."
  ]
},
{
  id: 79,
  title: "Käsekuchen ohne Boden",
  category: "Kuchen",
  ingredients: [
    "750 g Magerquark",
    "150 g Zucker",
    "3 Eier",
    "1 Päckchen Vanillepuddingpulver",
    "100 ml Milch",
    "100 g weiche Butter",
    "1 TL Zitronenschale"
  ],
  instructions: [
    "Backofen auf 170 °C vorheizen.",
    "Quark, Zucker, Eier, Puddingpulver und Milch verrühren.",
    "Butter und Zitronenschale unterrühren.",
    "Eine Springform einfetten und die Masse hineingeben.",
    "Etwa 55 bis 65 Minuten backen, bis die Mitte weitgehend fest ist.",
    "Im ausgeschalteten Ofen bei leicht geöffneter Tür langsam abkühlen lassen.",
    "Vor dem Anschneiden vollständig auskühlen lassen."
  ]
},
{
  id: 80,
  title: "Pflaumenkuchen mit Hefeteig",
  category: "Kuchen",
  ingredients: [
    "400 g Mehl",
    "200 ml lauwarme Milch",
    "1 Päckchen Trockenhefe",
    "60 g Zucker",
    "60 g weiche Butter",
    "1 Ei",
    "1 Prise Salz",
    "700 g Pflaumen",
    "1 TL Zimt"
  ],
  instructions: [
    "Mehl, Trockenhefe, Zucker und Salz vermischen.",
    "Milch, Butter und Ei dazugeben und zu einem glatten Teig verkneten.",
    "Teig abgedeckt etwa 60 Minuten gehen lassen.",
    "Pflaumen waschen, entsteinen und vierteln.",
    "Teig auf einem Backblech verteilen.",
    "Pflaumen darauflegen und mit Zimt bestreuen.",
    "Noch einmal 15 Minuten gehen lassen.",
    "Bei 180 °C etwa 30 bis 35 Minuten backen."
  ]
}
  ,
{
  id: 81,
  title: "Schweizer Wurstsalat",
  category: "Salat",
  ingredients: [
    "300 g Lyoner",
    "150 g Emmentaler",
    "1 rote Zwiebel",
    "4 Gewürzgurken",
    "3 EL Essig",
    "3 EL Öl",
    "1 TL Senf",
    "Salz und Pfeffer",
    "Schnittlauch"
  ],
  instructions: [
    "Wurst und Käse in feine Streifen schneiden.",
    "Zwiebel in dünne Ringe schneiden.",
    "Gewürzgurken klein schneiden.",
    "Essig, Öl und Senf verrühren.",
    "Alles miteinander vermischen.",
    "Mit Salz, Pfeffer und Schnittlauch abschmecken.",
    "Vor dem Servieren etwa 20 Minuten kühl stellen."
  ]
},
{
  id: 82,
  title: "Bunter Reissalat",
  category: "Salat",
  ingredients: [
    "250 g Reis",
    "1 Paprika",
    "150 g Mais",
    "100 g Erbsen",
    "150 g Naturjoghurt",
    "2 EL Mayonnaise",
    "1 TL Senf",
    "Salz und Pfeffer"
  ],
  instructions: [
    "Reis nach Packungsanleitung kochen und abkühlen lassen.",
    "Paprika klein würfeln.",
    "Erbsen garen und abkühlen lassen.",
    "Joghurt, Mayonnaise und Senf verrühren.",
    "Reis, Paprika, Mais und Erbsen dazugeben.",
    "Alles vermischen und würzen.",
    "Bis zum Servieren kühl stellen."
  ]
},
{
  id: 83,
  title: "Maultaschen in der Brühe",
  category: "Hauptgericht",
  ingredients: [
    "500 g Maultaschen",
    "1 l Gemüsebrühe",
    "1 Zwiebel",
    "1 EL Butter",
    "Schnittlauch",
    "Pfeffer"
  ],
  instructions: [
    "Gemüsebrühe in einem großen Topf erhitzen.",
    "Maultaschen hineingeben und nach Packungsanleitung gar ziehen lassen.",
    "Zwiebel in Ringe schneiden.",
    "Butter in einer Pfanne schmelzen und Zwiebeln goldbraun braten.",
    "Maultaschen mit Brühe in Schüsseln verteilen.",
    "Zwiebeln und Schnittlauch darübergeben."
  ]
},
{
  id: 84,
  title: "Schwarzwurzeln in heller Soße",
  category: "Hauptgericht",
  ingredients: [
    "500 g Schwarzwurzeln",
    "1 EL Zitronensaft",
    "30 g Butter",
    "30 g Mehl",
    "300 ml Milch",
    "200 ml Gemüsebrühe",
    "Salz und Pfeffer",
    "Muskat",
    "1 EL gehackte Petersilie"
  ],
  instructions: [
    "Schwarzwurzeln gründlich vorbereiten und in Stücke schneiden.",
    "Mit Zitronensaft in Wasser geben, damit sie hell bleiben.",
    "In leicht gesalzenem Wasser weich kochen und abgießen.",
    "Butter in einem Topf schmelzen und Mehl einrühren.",
    "Milch und Gemüsebrühe nach und nach unter Rühren dazugeben.",
    "Soße cremig köcheln lassen und würzen.",
    "Schwarzwurzeln unterheben und mit Petersilie servieren."
  ]
},
{
  id: 85,
  title: "Erbsen-Möhren-Gemüse",
  category: "Beilage",
  ingredients: [
    "300 g Erbsen",
    "300 g Möhren",
    "20 g Butter",
    "100 ml Gemüsebrühe",
    "1 TL Zucker",
    "Salz und Pfeffer",
    "1 EL gehackte Petersilie"
  ],
  instructions: [
    "Möhren schälen und in Scheiben schneiden.",
    "Butter in einem Topf schmelzen.",
    "Möhren dazugeben und kurz anschwitzen.",
    "Gemüsebrühe und Zucker hinzufügen.",
    "Etwa 10 Minuten köcheln lassen.",
    "Erbsen dazugeben und weitere 5 bis 8 Minuten garen.",
    "Mit Salz, Pfeffer und Petersilie abschmecken."
  ]
},
{
  id: 86,
  title: "Zwetschgenknödel",
  category: "Dessert",
  ingredients: [
    "500 g gekochte Kartoffeln",
    "150 g Mehl",
    "1 Ei",
    "1 Prise Salz",
    "8 Zwetschgen",
    "8 Würfelzucker",
    "50 g Butter",
    "80 g Semmelbrösel",
    "2 EL Zucker",
    "Zimt"
  ],
  instructions: [
    "Kartoffeln fein zerstampfen und abkühlen lassen.",
    "Mit Mehl, Ei und Salz zu einem Teig verkneten.",
    "Zwetschgen waschen, entsteinen und jeweils mit einem Würfelzucker füllen.",
    "Teig in acht Portionen teilen und die Zwetschgen damit umhüllen.",
    "Knödel in leicht siedendem Wasser etwa 12 bis 15 Minuten gar ziehen lassen.",
    "Butter in einer Pfanne schmelzen und Semmelbrösel darin goldbraun rösten.",
    "Zucker und Zimt einrühren.",
    "Knödel abtropfen lassen und in den Bröseln wenden."
  ]
},
{
  id: 87,
  title: "Grießklößchen mit Vanillesoße",
  category: "Dessert",
  ingredients: [
    "250 ml Milch",
    "50 g Butter",
    "80 g Weichweizengrieß",
    "1 Ei",
    "1 EL Zucker",
    "1 Prise Salz",
    "500 ml Vanillesoße"
  ],
  instructions: [
    "Milch, Butter, Zucker und Salz in einem Topf erhitzen.",
    "Grieß unter Rühren einrieseln lassen.",
    "Unter Rühren eindicken lassen und etwas abkühlen lassen.",
    "Ei unterrühren.",
    "Mit zwei Löffeln kleine Klößchen formen.",
    "In leicht siedendem Wasser etwa 8 bis 10 Minuten gar ziehen lassen.",
    "Mit warmer Vanillesoße servieren."
  ]
},
{
  id: 88,
  title: "Zitronenkuchen vom Blech",
  category: "Kuchen",
  ingredients: [
    "300 g Mehl",
    "200 g Zucker",
    "200 g weiche Butter",
    "4 Eier",
    "1 Päckchen Backpulver",
    "2 Zitronen",
    "100 g Puderzucker",
    "2 EL Zitronensaft"
  ],
  instructions: [
    "Backofen auf 180 °C vorheizen.",
    "Butter und Zucker cremig rühren.",
    "Eier einzeln unterrühren.",
    "Mehl und Backpulver mischen und unterheben.",
    "Abrieb und Saft einer Zitrone dazugeben.",
    "Teig auf einem Backblech verteilen.",
    "Etwa 20 bis 25 Minuten backen und abkühlen lassen.",
    "Puderzucker mit Zitronensaft verrühren und auf dem Kuchen verteilen."
  ]
},
{
  id: 89,
  title: "Nusskuchen",
  category: "Kuchen",
  ingredients: [
    "200 g gemahlene Haselnüsse",
    "150 g Mehl",
    "180 g Zucker",
    "150 g Butter",
    "3 Eier",
    "1 Päckchen Backpulver",
    "100 ml Milch",
    "1 Päckchen Vanillezucker"
  ],
  instructions: [
    "Backofen auf 180 °C vorheizen.",
    "Butter, Zucker und Vanillezucker cremig rühren.",
    "Eier einzeln unterrühren.",
    "Mehl, Backpulver und Haselnüsse vermischen.",
    "Trockene Zutaten abwechselnd mit der Milch unterrühren.",
    "Teig in eine gefettete Kastenform geben.",
    "Etwa 45 bis 50 Minuten backen.",
    "Abkühlen lassen und aus der Form lösen."
  ]
},
{
  id: 90,
  title: "Hefezopf",
  category: "Gebäck",
  ingredients: [
    "500 g Mehl",
    "250 ml lauwarme Milch",
    "1 Päckchen Trockenhefe",
    "70 g Zucker",
    "80 g weiche Butter",
    "1 Ei",
    "1 Prise Salz",
    "1 Eigelb zum Bestreichen",
    "1 EL Milch zum Bestreichen"
  ],
  instructions: [
    "Mehl, Trockenhefe, Zucker und Salz vermischen.",
    "Milch, Butter und Ei dazugeben.",
    "Alles zu einem glatten Teig verkneten.",
    "Abgedeckt etwa 60 Minuten gehen lassen.",
    "Teig in drei gleich große Stränge teilen.",
    "Die Stränge zu einem Zopf flechten.",
    "Weitere 20 Minuten gehen lassen.",
    "Eigelb mit Milch verrühren und den Zopf damit bestreichen.",
    "Bei 180 °C etwa 25 bis 30 Minuten goldbraun backen."
  ]
}
  ,
{
  id: 91,
  title: "Rinderhack-Lauch-Auflauf",
  category: "Hauptgericht",
  ingredients: [
    "400 g Rinderhackfleisch",
    "2 Stangen Lauch",
    "500 g Kartoffeln",
    "200 ml Sahne",
    "150 g geriebener Käse",
    "1 Zwiebel",
    "Salz und Pfeffer",
    "1 EL Öl"
  ],
  instructions: [
    "Backofen auf 180 °C vorheizen.",
    "Kartoffeln schälen, in Scheiben schneiden und kurz vorgaren.",
    "Lauch waschen und in Ringe schneiden.",
    "Zwiebel würfeln und mit dem Hackfleisch in Öl vollständig durchbraten.",
    "Lauch dazugeben und einige Minuten mitgaren.",
    "Kartoffeln und Hackfleisch-Lauch-Mischung in eine Auflaufform geben.",
    "Sahne darüber verteilen und mit Käse bestreuen.",
    "Etwa 30 Minuten backen, bis die Kartoffeln weich sind."
  ]
},
{
  id: 92,
  title: "Gemüsefrikadellen",
  category: "Hauptgericht",
  ingredients: [
    "2 Karotten",
    "1 Zucchini",
    "2 Kartoffeln",
    "1 Ei",
    "100 g Haferflocken",
    "50 g geriebener Käse",
    "Salz und Pfeffer",
    "2 EL Öl"
  ],
  instructions: [
    "Karotten, Zucchini und Kartoffeln raspeln.",
    "Geraspeltes Gemüse gut ausdrücken.",
    "Mit Ei, Haferflocken und Käse vermischen.",
    "Mit Salz und Pfeffer würzen.",
    "Aus der Masse kleine Frikadellen formen.",
    "Öl in einer Pfanne erhitzen.",
    "Frikadellen von beiden Seiten goldbraun braten, bis sie durchgegart sind."
  ]
},
{
  id: 93,
  title: "Hähnchen mit Rahmsoße und Spätzle",
  category: "Hauptgericht",
  ingredients: [
    "400 g Hähnchenbrust",
    "400 g Spätzle",
    "200 ml Sahne",
    "150 ml Gemüsebrühe",
    "1 Zwiebel",
    "150 g Champignons",
    "1 EL Öl",
    "Salz und Pfeffer",
    "Petersilie"
  ],
  instructions: [
    "Spätzle nach Packungsanleitung zubereiten.",
    "Hähnchenbrust in Streifen schneiden.",
    "Zwiebel und Champignons klein schneiden.",
    "Öl in einer Pfanne erhitzen und das Hähnchen vollständig durchbraten.",
    "Zwiebel und Champignons dazugeben und anbraten.",
    "Gemüsebrühe und Sahne angießen.",
    "Einige Minuten köcheln lassen und würzen.",
    "Mit Spätzle und Petersilie servieren."
  ]
},
{
  id: 94,
  title: "Minestrone nach deutscher Hausmannsart",
  category: "Suppe und Eintopf",
  ingredients: [
    "2 Karotten",
    "2 Kartoffeln",
    "1 Zucchini",
    "150 g grüne Bohnen",
    "100 g kleine Nudeln",
    "1 Zwiebel",
    "1 l Gemüsebrühe",
    "200 g gehackte Tomaten",
    "Salz und Pfeffer"
  ],
  instructions: [
    "Gemüse waschen, schälen und klein schneiden.",
    "Zwiebel würfeln und in einem großen Topf glasig dünsten.",
    "Karotten, Kartoffeln und Bohnen dazugeben.",
    "Gemüsebrühe und gehackte Tomaten angießen.",
    "Etwa 15 Minuten köcheln lassen.",
    "Zucchini und Nudeln dazugeben.",
    "Weitere 8 bis 10 Minuten kochen, bis Gemüse und Nudeln gar sind.",
    "Mit Salz und Pfeffer abschmecken."
  ]
},
{
  id: 95,
  title: "Bohnensuppe mit Kartoffeln",
  category: "Suppe und Eintopf",
  ingredients: [
    "400 g grüne Bohnen",
    "400 g Kartoffeln",
    "2 Karotten",
    "1 Zwiebel",
    "900 ml Gemüsebrühe",
    "1 EL Öl",
    "1 TL Bohnenkraut",
    "Salz und Pfeffer"
  ],
  instructions: [
    "Bohnen waschen, Enden abschneiden und in Stücke teilen.",
    "Kartoffeln und Karotten schälen und würfeln.",
    "Zwiebel klein schneiden und in Öl glasig dünsten.",
    "Gemüse und Gemüsebrühe dazugeben.",
    "Etwa 20 bis 25 Minuten kochen, bis die Bohnen vollständig gar und weich sind.",
    "Mit Bohnenkraut, Salz und Pfeffer abschmecken."
  ]
},
{
  id: 96,
  title: "Bayerischer Krautsalat",
  category: "Salat",
  ingredients: [
    "500 g Weißkohl",
    "1 kleine Zwiebel",
    "3 EL Essig",
    "2 EL Öl",
    "1 TL Zucker",
    "1 TL Kümmel",
    "Salz und Pfeffer"
  ],
  instructions: [
    "Weißkohl fein schneiden oder hobeln.",
    "Zwiebel klein würfeln.",
    "Essig, Öl, Zucker, Kümmel, Salz und Pfeffer verrühren.",
    "Dressing über den Kohl geben.",
    "Alles gründlich vermischen und etwas durchkneten.",
    "Mindestens 30 Minuten ziehen lassen."
  ]
},
{
  id: 97,
  title: "Grießauflauf mit Äpfeln",
  category: "Dessert",
  ingredients: [
    "500 ml Milch",
    "100 g Weichweizengrieß",
    "2 Äpfel",
    "2 Eier",
    "50 g Zucker",
    "1 Päckchen Vanillezucker",
    "30 g Butter",
    "1 Prise Salz",
    "Butter für die Form"
  ],
  instructions: [
    "Backofen auf 180 °C vorheizen.",
    "Milch mit Zucker, Vanillezucker und Salz erhitzen.",
    "Grieß einrühren und unter Rühren eindicken lassen.",
    "Etwas abkühlen lassen.",
    "Eier und Butter unterrühren.",
    "Äpfel schälen, entkernen und in kleine Stücke schneiden.",
    "Äpfel unter die Grießmasse heben.",
    "In eine gefettete Auflaufform geben und etwa 30 bis 35 Minuten backen."
  ]
},
{
  id: 98,
  title: "Schokoladenkuchen",
  category: "Kuchen",
  ingredients: [
    "200 g Mehl",
    "150 g Zucker",
    "150 g Butter",
    "3 Eier",
    "100 g Zartbitterschokolade",
    "2 EL Kakaopulver",
    "1 Päckchen Backpulver",
    "100 ml Milch"
  ],
  instructions: [
    "Backofen auf 180 °C vorheizen.",
    "Schokolade vorsichtig schmelzen und etwas abkühlen lassen.",
    "Butter und Zucker cremig rühren.",
    "Eier einzeln unterrühren.",
    "Geschmolzene Schokolade dazugeben.",
    "Mehl, Kakao und Backpulver vermischen.",
    "Trockene Zutaten abwechselnd mit der Milch unterrühren.",
    "Teig in eine gefettete Kuchenform geben.",
    "Etwa 35 bis 40 Minuten backen und abkühlen lassen."
  ]
},
{
  id: 99,
  title: "Berliner Luft Dessert",
  category: "Dessert",
  ingredients: [
    "500 ml Milch",
    "1 Päckchen Vanillepuddingpulver",
    "40 g Zucker",
    "200 ml Schlagsahne",
    "1 Päckchen Vanillezucker",
    "100 g Himbeeren"
  ],
  instructions: [
    "Puddingpulver mit etwas Milch und Zucker glatt rühren.",
    "Restliche Milch erhitzen.",
    "Puddingmischung einrühren und kurz aufkochen lassen.",
    "Pudding vollständig abkühlen lassen.",
    "Sahne mit Vanillezucker steif schlagen.",
    "Sahne vorsichtig unter den kalten Pudding heben.",
    "In Dessertgläser füllen und mit Himbeeren garnieren.",
    "Bis zum Servieren kühl stellen."
  ]
},
{
  id: 100,
  title: "Apfel-Zimt-Muffins",
  category: "Gebäck",
  ingredients: [
    "250 g Mehl",
    "120 g Zucker",
    "2 Äpfel",
    "2 Eier",
    "100 ml Milch",
    "100 g Butter",
    "1 Päckchen Backpulver",
    "1 TL Zimt",
    "1 Päckchen Vanillezucker"
  ],
  instructions: [
    "Backofen auf 180 °C vorheizen und Muffinförmchen vorbereiten.",
    "Äpfel schälen, entkernen und klein würfeln.",
    "Butter, Zucker und Vanillezucker verrühren.",
    "Eier und Milch dazugeben.",
    "Mehl, Backpulver und Zimt vermischen und unterrühren.",
    "Apfelstücke unterheben.",
    "Teig auf die Muffinförmchen verteilen.",
    "Etwa 20 bis 25 Minuten backen und abkühlen lassen."
  ]
}
];

module.exports = germanRecipes;
