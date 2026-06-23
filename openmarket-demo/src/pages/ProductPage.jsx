import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProducts } from '../data/sampleData'

export default function ProductPage(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(()=>{
    const p = getProducts().find(x=>x.id===id)
    setProduct(p)
  }, [id])

  if(!product) return <div>Product not found</div>

  return (
    <div className="bg-white rounded shadow p-6 md:flex gap-6">
      <div className="md:w-1/2">
        <img src={product.image} alt={product.title} className="w-full h-96 object-cover rounded" />
      </div>
      <div className="md:flex-1">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <div className="text-xl text-green-700 font-semibold mt-2">${product.price}</div>
        <p className="mt-4 text-gray-700">{product.description}</p>
        <div className="mt-6">
          <div className="text-sm text-gray-600">Seller: {product.sellerName}</div>
          <a className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded" href={`mailto:${product.contact}?subject=Interested%20in%20${encodeURIComponent(product.title)}`}>Contact Seller</a>
        </div>
      </div>
    </div>
  )
}
