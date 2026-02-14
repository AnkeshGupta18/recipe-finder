function RecipeCard({ recipe, onSelect }) {
  const handleClick = () => {
    onSelect(recipe);
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  return (
    <div className="card" onClick={handleClick}>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      <h3>{recipe.strMeal}</h3>
      <p>{recipe.strArea} Cuisine</p>
    </div>
  );
}

export default RecipeCard;
