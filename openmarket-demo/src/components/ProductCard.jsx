import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({product, showAdminControls, onDelete, onToggleOffer}){
  return (
    <div className="bg-white rounded shadow-sm overflow-hidden flex flex-col">
      <Link to={`/products/${product.id}`} className="block h-48 overflow-hidden">
        <img src={product.image} alt={product.title} className="w-full h-full object-cover transform hover:scale-105 transition" />
      </Link>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-lg">{product.title}</h3>
        <p className="text-sm text-gray-600 mt-1 flex-1">{product.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <div className="text-xl font-bold">${product.price}</div>
            <div className="text-xs text-gray-500">{product.sellerName}</div>
          </div>
          <div className="flex flex-col items-end">
            <a href={`mailto:${product.contact}?subject=Interested%20in%20${encodeURIComponent(product.title)}`} className="px-3 py-1 bg-blue-600 text-white rounded text-sm">Contact</a>
            {product.isOffer && <span className="mt-2 text-sm bg-yellow-100 px-2 py-1 rounded">🔥 Featured</span>}
          </div>
        </div>

        {showAdminControls && (
          <div className="mt-3 flex gap-2">
            <button onClick={()=>onToggleOffer(product.id)} className="text-sm px-2 py-1 bg-green-100 rounded">{product.isOffer? 'Remove Offer' : 'Make Offer'}</button>
            <button onClick={()=>onDelete(product.id)} className="text-sm px-2 py-1 bg-red-100 rounded">Delete</button>
          </div>
        )}
      </div>
    </div>
  )
}
