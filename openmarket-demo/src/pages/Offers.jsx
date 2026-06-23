import React, { useEffect, useState } from 'react'
import { getProducts, saveProducts } from '../data/sampleData'
import ProductCard from '../components/ProductCard'
import { getCurrentUser } from '../utils/storage'

export default function Offers(){
  const [products, setProducts] = useState([])
  useEffect(()=> setProducts(getProducts()), [])

  const offers = products.filter(p=>p.isOffer)
  const user = getCurrentUser()

  function toggleOffer(id){
    if(!user || user.role!=='admin') return
    const updated = products.map(p=> p.id===id? {...p, isOffer: !p.isOffer} : p)
    saveProducts(updated)
    setProducts(updated)
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Offers</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {offers.map(p=> <ProductCard key={p.id} product={p} showAdminControls={user && user.role==='admin'} onToggleOffer={toggleOffer} />)}
      </div>
    </div>
  )
}
