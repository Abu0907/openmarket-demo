import React, { useEffect, useState } from 'react'
import { getCurrentUser } from '../utils/storage'
import { getProducts } from '../data/sampleData'
import ProductCard from '../components/ProductCard'

export default function Profile(){
  const user = getCurrentUser()
  const [myProducts, setMyProducts] = useState([])

  useEffect(()=>{
    if(user){
      setMyProducts(getProducts().filter(p=>p.contact===user.email || p.sellerName===user.name))
    }
  }, [user])

  if(!user) return <div>Please login to view profile</div>

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold">{user.name}</h2>
        <div className="text-sm text-gray-600">{user.email}</div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">Your Uploads</h3>
        {myProducts.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {myProducts.map(p=> <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="text-sm text-gray-600">No uploads yet.</div>
        )}
      </div>
    </div>
  )
}
