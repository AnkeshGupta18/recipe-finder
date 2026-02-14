import { useState } from "react";
import Search from "./components/Search";
import RecipeCard from "./components/RecipeCard";
import RecipeDetail from "./components/RecipeDetail";
import "./index.css";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const [error, setError] = useState("");

const searchRecipes = async (query) => {
  if (!query) return;

  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
  );
  const data = await res.json();

  if (!data.meals) {
    setRecipes([]);
    setSelectedRecipe(null);
    setError("❌ Item not found. Try something else.");
  } else {
    setRecipes(data.meals);
    setError("");
  }
};


  return (
    <div className="app">
      <h1>🍛 Recipe Finder</h1>

      <Search onSearch={searchRecipes} />
{error && <p className="error">{error}</p>}

      <div className="recipe-list">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            onSelect={setSelectedRecipe}
          />
        ))}
      </div>

      {selectedRecipe && <RecipeDetail recipe={selectedRecipe} />}
    </div>
  );
}

export default App;
