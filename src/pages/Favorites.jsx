import React from 'react'
import { useFavorites } from '../contexts/FavoritesContext'
import recipesData from '../data/recipes.json'
import RecipeCard from '../components/RecipeCard'

export default function Favorites() {
  const { favorites } = useFavorites()
  const favRecipes = recipesData.filter(r => favorites.includes(r.id))

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-semibold mb-6">Your Favorites</h2>

      {favRecipes.length === 0 ? (
        <div className="text-slate-500">
          You haven't added any favorites yet. Browse recipes and tap
          <span className="font-medium text-rose-600"> “Add to Favorites”</span>.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-fade-in">
          {favRecipes.map(r => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      )}
    </main>
  )
}
