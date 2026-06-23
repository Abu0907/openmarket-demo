import React from 'react'

export default function FilterPanel({filters, setFilters}){
  return (
    <div className="bg-white p-4 rounded shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <select value={filters.category} onChange={e=>setFilters({...filters, category: e.target.value})} className="p-2 border rounded">
          <option value="">All Categories</option>
          <option value="phones">Phones</option>
          <option value="laptops">Laptops</option>
          <option value="watches">Watches</option>
          <option value="gaming">Gaming</option>
        </select>
        <input type="number" placeholder="Min price" value={filters.min||''} onChange={e=>setFilters({...filters, min: e.target.value})} className="p-2 border rounded" />
        <input type="number" placeholder="Max price" value={filters.max||''} onChange={e=>setFilters({...filters, max: e.target.value})} className="p-2 border rounded" />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <label className="text-sm">Sort:</label>
        <select value={filters.sort} onChange={e=>setFilters({...filters, sort: e.target.value})} className="p-2 border rounded">
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  )
}
