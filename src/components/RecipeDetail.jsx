function RecipeDetail({ recipe }) {
  // Extract ingredients dynamically
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];

    if (ingredient && ingredient.trim() !== "") {
      ingredients.push(`${ingredient} - ${measure}`);
    }
  }

  return (
    <div className="detail">
      <h2>🍽️ {recipe.strMeal}</h2>

      <img src={recipe.strMealThumb} alt={recipe.strMeal} />

      <h3>🧾 Ingredients</h3>
      <ul>
        {ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3>👨‍🍳 How to Cook</h3>
      <p className="instructions">{recipe.strInstructions}</p>
    </div>
  );
}

export default RecipeDetail;
