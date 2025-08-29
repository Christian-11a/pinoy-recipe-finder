import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { FavoritesProvider } from './contexts/FavoritesContext'
import Header from './components/Header'
import Home from './pages/Home'
import RecipeDetail from './pages/RecipeDetail'
import Favorites from './pages/Favorites'
import TopScroll from './components/TopScroll'

export default function App() {
  const [search, setSearch] = useState('')

  return (
    <FavoritesProvider>
      <TopScroll /> {/* Scroll to top on every route change */}
      <div className="min-h-screen flex flex-col">
        <Header search={search} setSearch={setSearch} />

        <Routes>
          <Route path="/" element={<Home search={search} />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>

        <footer className="mt-auto py-6 text-center text-sm text-slate-500">
          Built with ❤️ — Filipino Cookbook
        </footer>
      </div>
    </FavoritesProvider>
  )
}