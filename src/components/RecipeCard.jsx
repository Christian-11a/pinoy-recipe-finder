import React from 'react'
import { Link } from 'react-router-dom'
import { useFavorites } from '../contexts/FavoritesContext'
import { Heart } from 'lucide-react'

export default function RecipeCard({ recipe }) {
  const { toggleFavorite, isFavorite } = useFavorites()
  const fav = isFavorite(recipe.id)

  return (
    <Link
      to={`/recipe/${recipe.id}`}
     className="group w-full bg-white rounded-xl overflow-hidden border border-rose-100 hover:shadow-2xl hover:-translate-y-1 hover:ring-1 hover:ring-rose-300 transition-transform duration-300 flex flex-col">
      {/* Image container with fixed aspect ratio */}
      <div className="aspect-[4/3] bg-slate-100 overflow-hidden flex items-center justify-center relative">
        {recipe.image ? (
          <img
            src={recipe.image}
            alt={recipe.name}
           className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 ease-in-out"/>
        ) : (
          <div className="text-slate-400">No image</div>
        )}

        {/* Favorite button overlay on top-right of image */}
        <button
          onClick={(e) => {
            e.preventDefault() // stop <Link> navigation
            toggleFavorite(recipe.id)
          }}
          className="absolute top-2 right-2 p-2.5 rounded-full bg-white/90 hover:bg-white shadow-md hover:scale-110 transition-transform duration-200">
          <Heart
            size={18}
            className={fav ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}
          />
        </button>
      </div>

      {/* Content area */}
      <div className="p-4 flex-1 flex flex-col bg-rose-50/60">
        <h3 className="text-lg font-semibold">{recipe.name}</h3>
        <p className="text-sm text-slate-500 mt-1 line-clamp-2">
          {recipe.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex gap-2">
            {recipe.tags?.slice(0, 2).map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-rose-50 text-rose-600 rounded-full text-xs font-semibold uppercase">
                {tag}
              </span>
            ))}
          </div>
        <div className="px-4 py-1.5 rounded-full bg-rose-50 text-rose-600 text-sm font-medium shadow-sm group-hover:bg-rose-100 group-hover:shadow-md transition-all duration-200 cursor-pointer">View</div>
        </div>
      </div>
    </Link>
  )
}