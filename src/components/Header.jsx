import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useFavorites } from '../contexts/FavoritesContext'

export default function Header({ search, setSearch }) {
  const { favorites } = useFavorites()
  const location = useLocation()

  const navLink = (to, label) => (
    <Link
      to={to}
      className={`px-3 py-2 rounded-md transition-all duration-200 ${
      location.pathname === to
    ? 'bg-white/25 text-white font-semibold shadow-md'
    : 'text-white/90 hover:bg-white/20 hover:scale-105'
    }`}
    >
      {label}
      {to === '/favorites' && (
        <span className="ml-2 inline-flex items-center px-2 py-0.5 text-xs font-medium bg-rose-100 text-rose-600 rounded-full shadow-sm">
          {favorites.length}
        </span>
      )}
    </Link>
  )

  return (
    <header className="w-full bg-gradient-to-r from-amber-400 to-rose-500 text-white sticky top-0 z-40 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 hover:scale-105 transition-transform">
          <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center font-semibold">
            FC
          </div>
          <div>
            <div className="text-lg font-bold">Filipino Cookbook</div>
            <div className="text-xs text-white/80 font-semibold">Classic Recipes</div>
          </div>
        </Link>

        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search recipes..."
          className="flex-1 max-w-xl px-4 py-2 rounded-lg bg-white/80 backdrop-blur-sm shadow-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/50 transition"
        />

        {/* Navigation */}
        <nav className="flex items-center gap-2">
          {navLink('/', 'Home')}
          {navLink('/favorites', 'Favorites')}
        </nav>
      </div>
    </header>
  )
}