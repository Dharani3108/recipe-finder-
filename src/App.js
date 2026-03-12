import React, { useState } from "react";
import RecipeCard from "./RecipeCard";
import "./App.css";

function App() {
  const [ingredient, setIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [expandedRecipeId, setExpandedRecipeId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [searched, setSearched] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false); // ✅ NEW STATE

  const MEAT_KEYWORDS = ["chicken", "beef", "pork", "fish", "lamb", "turkey", "bacon", "shrimp"];

  const fetchRecipes = async () => {
    if (!ingredient.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${ingredient}`
      );
      const data = await response.json();
      setRecipes(data.meals || []);
    } catch (error) {
      console.error("Error fetching recipes:", error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") fetchRecipes();
  };

  const handleToggleDetails = (id) => {
    setExpandedRecipeId((prev) => (prev === id ? null : id));
  };

  const handleFavorite = (recipe) => {
    setFavorites((prev) => {
      const exists = prev.find((r) => r.idMeal === recipe.idMeal);
      if (exists) {
        return prev.filter((r) => r.idMeal !== recipe.idMeal);
      } else {
        return [...prev, recipe];
      }
    });
  };

  // ✅ NEW: Toggle favorites section visibility
  const toggleFavorites = () => {
    setShowFavorites((prev) => !prev);
  };

  const filteredRecipes = vegetarianOnly
    ? recipes.filter((recipe) => {
        const title = recipe.strMeal.toLowerCase();
        const instructions = (recipe.strInstructions || "").toLowerCase();
        return !MEAT_KEYWORDS.some(
          (keyword) => title.includes(keyword) || instructions.includes(keyword)
        );
      })
    : recipes;

  return (
    <div className="app-container">
      <h1 className="app-title">🍽️ Recipe Finder</h1>

      {/* ✅ UPDATED: Clickable Favorites Header */}
      <div className="favorites-section">
        <h2 className="favorites-heading" onClick={toggleFavorites}>
          ❤️ Favorites ({favorites.length})
          <span className="toggle-arrow">{showFavorites ? " ▲" : " ▼"}</span>
        </h2>

        {/* ✅ Conditionally render favorites list */}
        {showFavorites && (
          <>
            {favorites.length === 0 ? (
              <p className="no-favorites">No favorite recipes yet</p>
            ) : (
              <div className="recipe-grid">
                {favorites.map((recipe) => (
                  <RecipeCard
                    key={recipe.idMeal}
                    recipe={recipe}
                    isExpanded={expandedRecipeId === recipe.idMeal}
                    isFavorited={true}
                    onToggleDetails={handleToggleDetails}
                    onFavorite={handleFavorite}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter an ingredient (e.g. pasta, chicken)"
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          onKeyDown={handleKeyDown}
          className="search-input"
        />
        <button onClick={fetchRecipes} className="search-button">
          🔍 Search
        </button>
      </div>

      {/* Vegetarian Filter */}
      <div className="filter-bar">
        <button
          className={`filter-button ${vegetarianOnly ? "active" : ""}`}
          onClick={() => setVegetarianOnly((prev) => !prev)}
        >
          🥦 {vegetarianOnly ? "Showing Vegetarian Only" : "Vegetarian Only"}
        </button>
      </div>

      {/* Loading State */}
      {loading && <p className="status-message">⏳ Loading recipes...</p>}

      {/* No Results State */}
      {!loading && searched && filteredRecipes.length === 0 && (
        <p className="status-message">😕 No recipes found. Try a different ingredient!</p>
      )}

      {/* Recipe Results Grid */}
      <div className="recipe-grid">
        {filteredRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            isExpanded={expandedRecipeId === recipe.idMeal}
            isFavorited={favorites.some((fav) => fav.idMeal === recipe.idMeal)}
            onToggleDetails={handleToggleDetails}
            onFavorite={handleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
