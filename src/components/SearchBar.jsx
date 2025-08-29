import React from 'react'


export default function SearchBar({ value, onChange, placeholder='Search...' }){
return (
<div className="w-full">
<input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
</div>
)
}