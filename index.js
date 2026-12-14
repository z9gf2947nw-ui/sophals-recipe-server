
const express = require("express");
const cors = require("cors");
const germanRecipes = require("./recipes");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("Sophals Food Tracker läuft! ♡");
});

// Deutsche Rezeptsuche
app.get("/german-recipes", (req, res) => {
  try {
    const query = req.query.query;

    if (!query || !query.trim()) {
      return res.status(400).json({
        error: "Bitte einen Suchbegriff eingeben."
      });
    }

    const searchTerm = query.trim().toLocaleLowerCase("de");

    const results = germanRecipes
      .filter(recipe => {
        const titleMatches = recipe.title
          .toLocaleLowerCase("de")
          .includes(searchTerm);

        const ingredientMatches = recipe.ingredients.some(
          ingredient =>
            ingredient.toLocaleLowerCase("de").includes(searchTerm)
        );

        return titleMatches || ingredientMatches;
      })
      .map(recipe => ({
        ...recipe,
        source: "german"
      }));

    res.json({ results });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Deutsche Rezeptsuche fehlgeschlagen."
    });
  }
});

// Spoonacular-Rezeptsuche
app.get("/recipes", async (req, res) => {
  try {
    const query = req.query.query;
    const apiKey = process.env.SPOONACULAR_API_KEY;

    if (!query) {
      return res.status(400).json({
        error: "Bitte einen Suchbegriff eingeben."
      });
    }

    if (!apiKey) {
      return res.status(500).json({
        error: "API-Schlüssel fehlt."
      });
    }

    const url =
      `https://api.spoonacular.com/recipes/complexSearch?` +
      `query=${encodeURIComponent(query)}` +
      `&number=10` +
      `&addRecipeInformation=true` +
      `&instructionsRequired=true` +
      `&sort=popularity` +
      `&sortDirection=desc` +
      `&apiKey=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Rezeptsuche fehlgeschlagen."
      });
    }

    const results = (data.results || []).map(recipe => ({
      id: recipe.id,
      title: recipe.title,
      image: recipe.image,
      sourceUrl: recipe.sourceUrl,
      source: "spoonacular"
    }));

    res.json({ results });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Serverfehler."
    });
  }
});

// Spoonacular-Rezeptdetails
app.get("/recipe/:id", async (req, res) => {
  try {
    const apiKey = process.env.SPOONACULAR_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "API-Schlüssel fehlt."
      });
    }

    const response = await fetch(
      `https://api.spoonacular.com/recipes/${req.params.id}/information?includeNutrition=true&apiKey=${apiKey}`
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Rezeptdetails konnten nicht geladen werden."
      });
    }

    res.json(data);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Serverfehler."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Sophals Recipe Server läuft!");
});
