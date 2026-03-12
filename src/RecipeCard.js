import React from "react";

function RecipeCard({ recipe, isExpanded, isFavorited, onToggleDetails, onFavorite }) {

  const getIngredients = () => {
    const ingredients = [];
    for (let i = 1; i <= 10; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== "") {
        ingredients.push(`${measure ? measure.trim() : ""} ${ingredient.trim()}`.trim());
      }
    }
    return ingredients;
  };

  const shortInstructions = recipe.strInstructions
    ? recipe.strInstructions.substring(0, 300) + "..."
    : "No instructions available.";

  return (
    <div className="recipe-card">
      {/* Recipe Image */}
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="recipe-image"
      />

      {/* Recipe Title */}
      <h2 className="recipe-title">{recipe.strMeal}</h2>

      {/* Category & Area Tags */}
      <div className="recipe-tags">
        {recipe.strCategory && <span className="tag">🏷️ {recipe.strCategory}</span>}
        {recipe.strArea && <span className="tag">🌍 {recipe.strArea}</span>}
      </div>

      {/* Action Buttons */}
      <div className="card-buttons">
        <button
          className="btn btn-details"
          onClick={() => onToggleDetails(recipe.idMeal)}
        >
          {isExpanded ? "🔼 Hide Details" : "🔽 Show Details"}
        </button>

        {/* ✅ FEATURE 2 — Toggle Favorite Button */}
        <button
          className={`btn btn-favorite ${isFavorited ? "favorited" : ""}`}
          onClick={() => onFavorite(recipe)}
        >
          {isFavorited ? "💔 Unfavorite" : "❤️ Favorite"}
        </button>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="recipe-details">
          <h3>🧂 Ingredients</h3>
          <ul className="ingredients-list">
            {getIngredients().map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
          <h3>📋 Instructions</h3>
          <p className="instructions">{shortInstructions}</p>
        </div>
      )}
    </div>
  );
}

export default RecipeCard;
