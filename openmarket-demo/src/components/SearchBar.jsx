import React from 'react'

export default function SearchBar({value, onChange, onFilterClick}){
  return (
    <div className="flex gap-2 items-center">
      <input value={value} onChange={e=>onChange(e.target.value)} placeholder="Search products, e.g., phone" className="flex-1 px-4 py-2 rounded border" />
      <button onClick={onFilterClick} className="px-4 py-2 bg-gray-200 rounded">Filters</button>
    </div>
  )
}
