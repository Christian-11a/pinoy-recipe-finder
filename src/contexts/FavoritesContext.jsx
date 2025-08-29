import React, { createContext, useContext, useEffect, useState } from 'react'


const FavoritesContext = createContext()
const STORAGE_KEY = 'filipino_cookbook_favorites_v1'


export function FavoritesProvider({ children }){
const [favorites, setFavorites] = useState([]) // store array of recipe IDs


// load from localStorage once
useEffect(()=>{
try{
const raw = localStorage.getItem(STORAGE_KEY)
if(raw){ setFavorites(JSON.parse(raw)) }
}catch(e){ console.warn('Failed to load favorites', e) }
}, [])


// persist on change
useEffect(()=>{
try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)) }
catch(e){ console.warn('Failed to save favorites', e) }
}, [favorites])


// helper functions - keep here so UI components use them via context
function toggleFavorite(id){
setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
}


function addFavorite(id){ if(!favorites.includes(id)) setFavorites(prev => [...prev, id]) }
function removeFavorite(id){ setFavorites(prev => prev.filter(x=> x !== id)) }
function isFavorite(id){ return favorites.includes(id) }


return (
<FavoritesContext.Provider value={{ favorites, toggleFavorite, addFavorite, removeFavorite, isFavorite }}>
{children}
</FavoritesContext.Provider>
)
}


export function useFavorites(){ return useContext(FavoritesContext) }   