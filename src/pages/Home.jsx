import React, { useMemo } from 'react'
import RecipeCard from '../components/RecipeCard'
import recipesData from '../data/recipes.json'

export default function Home({ search }) {
  const recipes = recipesData

  const filtered = useMemo(() => {
    const q = (search || '').trim().toLowerCase()
    if (!q) return recipes
    return recipes.filter(
      r =>
        r.name.toLowerCase().includes(q) ||
        (r.tags || []).some(t => t.toLowerCase().includes(q))
    )
  }, [recipes, search])

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-semibold mb-4">Recipes</h2>
      <p className="text-sm text-slate-500 mb-6">
        Browse classic Filipino dishes. Tip: try searching "adobo", "sinigang",
        or "kare-kare".
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-fade-in">
        {filtered.map(r => (
          <RecipeCard key={r.id} recipe={r} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-8 text-center text-slate-500">
          No recipes matched your search.
        </div>
      )}
    </main>
  )
}
