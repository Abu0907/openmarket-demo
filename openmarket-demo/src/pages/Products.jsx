import React, { useEffect, useState } from 'react'
import { getProducts, saveProducts } from '../data/sampleData'
import ProductCard from '../components/ProductCard'
import FilterPanel from '../components/FilterPanel'
import SearchBar from '../components/SearchBar'
import { getCurrentUser } from '../utils/storage'

export default function Products(){
  const [products, setProducts] = useState([])
  const [filters, setFilters] = useState({category:'', min:'', max:'', sort:'newest'})
  const [q, setQ] = useState('')

  useEffect(()=> setProducts(getProducts()), [])

  function applyFilters(list){
    let out = [...list]
    if(filters.category) out = out.filter(p=>p.category===filters.category)
    if(filters.min) out = out.filter(p=>p.price >= Number(filters.min))
    if(filters.max) out = out.filter(p=>p.price <= Number(filters.max))
    if(q) out = out.filter(p=> p.title.toLowerCase().includes(q.toLowerCase()) || p.description.toLowerCase().includes(q.toLowerCase()))
    if(filters.sort==='newest') out.sort((a,b)=>b.createdAt-a.createdAt)
    if(filters.sort==='price-asc') out.sort((a,b)=>a.price-b.price)
    if(filters.sort==='price-desc') out.sort((a,b)=>b.price-a.price)
    return out
  }

  const user = getCurrentUser()

  function handleDelete(id){
    if(!user || user.role!== 'admin') return
    const updated = products.filter(p=>p.id!==id)
    saveProducts(updated)
    setProducts(updated)
  }

  function toggleOffer(id){
    if(!user || user.role!=='admin') return
    const updated = products.map(p=> p.id===id? {...p, isOffer: !p.isOffer} : p)
    saveProducts(updated)
    setProducts(updated)
  }

  const list = applyFilters(products)

  return (
    <div className="space-y-4">
      <div className="md:flex md:items-center md:justify-between gap-4">
        <SearchBar value={q} onChange={setQ} onFilterClick={()=>{}} />
        <div className="w-72 mt-3 md:mt-0"><FilterPanel filters={filters} setFilters={setFilters} /></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {list.map(p=> <ProductCard key={p.id} product={p} showAdminControls={user && user.role==='admin'} onDelete={handleDelete} onToggleOffer={toggleOffer} />)}
      </div>
    </div>
  )
}
