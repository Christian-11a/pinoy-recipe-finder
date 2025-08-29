import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import recipesData from '../data/recipes.json'
import { useFavorites } from '../contexts/FavoritesContext'

export default function RecipeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isFavorite, toggleFavorite } = useFavorites()

  const recipe = recipesData.find(r => String(r.id) === String(id))
  if (!recipe)
    return (
      <main className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h3 className="text-2xl font-bold">Recipe not found</h3>
        <button
          onClick={() => navigate('/')}
          className="mt-6 px-5 py-3 bg-rose-600 text-white rounded-lg shadow hover:bg-rose-700 transition"
        >
          Back Home
        </button>
      </main>
    )

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-10">
      {/* Hero Image */}
      <div className="w-full h-80 md:h-[28rem] rounded-2xl overflow-hidden shadow-lg group">
        {recipe.image ? (
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400">
            No image
          </div>
        )}
      </div>

      {/* Title + Buttons */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold">{recipe.name}</h1>
          <p className="mt-2 text-lg text-slate-600">{recipe.excerpt}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => toggleFavorite(recipe.id)}
            className={`px-5 py-2.5 rounded-lg font-medium shadow transition ${
              isFavorite(recipe.id)
                ? 'bg-rose-600 text-white hover:bg-rose-700'
                : 'border border-rose-500 text-rose-600 hover:bg-rose-50'
            }`}
          >
            {isFavorite(recipe.id) ? '❤️ Favorited' : '♡ Add to Favorites'}
          </button>

          <button
            onClick={() => window.print()}
            className="px-5 py-2.5 rounded-lg border shadow-sm hover:bg-slate-50"
          >
            🖨 Print
          </button>
        </div>
      </div>

      {/* Recipe Sections */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow border border-slate-100 p-6">
          <h3 className="text-2xl font-semibold mb-4">📝 Ingredients</h3>
          <ul className="list-disc pl-5 text-slate-700 space-y-2">
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-xl shadow border border-slate-100 p-6">
          <h3 className="text-2xl font-semibold mb-4">👨‍🍳 Instructions</h3>
          <div className="prose max-w-none text-slate-700 leading-relaxed space-y-4">
            {recipe.instructions.map((step, i) => (
              <p key={i}>{step}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Notes */}
      {recipe.notes && (
        <section className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-lg shadow-sm">
          <h4 className="font-semibold text-amber-700 mb-2">Chef’s Notes</h4>
          <p className="text-slate-700 leading-relaxed">{recipe.notes}</p>
        </section>
      )}
    </main>
  )
}
