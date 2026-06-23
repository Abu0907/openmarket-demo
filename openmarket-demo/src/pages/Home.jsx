import React, { useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar'
import ProductCard from '../components/ProductCard'
import { getProducts, getAds } from '../data/sampleData'
import { Link } from 'react-router-dom'

export default function Home(){
  const [q, setQ] = useState('')
  const [products, setProducts] = useState([])
  const [ads, setAds] = useState([])

  useEffect(()=>{
    setProducts(getProducts())
    setAds(getAds())
  }, [])

  const trending = products.slice(0,3)
  const featured = products.filter(p=>p.isOffer)
  const latest = [...products].sort((a,b)=>b.createdAt-a.createdAt).slice(0,6)

  const results = products.filter(p=> p.title.toLowerCase().includes(q.toLowerCase()) || p.description.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="space-y-6">
      <section className="bg-gradient-to-r from-blue-500 to-green-400 text-white rounded p-8 flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1">
          <h1 className="text-3xl md:text-5xl font-bold">Buy & Sell Anything Locally</h1>
          <p className="mt-2 text-sm opacity-90">OpenMarket demo — upload items, contact sellers, and browse offers.</p>
          <div className="mt-4">
            <SearchBar value={q} onChange={setQ} onFilterClick={()=>{}} />
          </div>
        </div>
        <div className="w-64 h-40 bg-white/30 rounded flex items-center justify-center">Banner</div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Trending Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {trending.map(p=> <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Featured Offers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {featured.length? featured.map(p=> <ProductCard key={p.id} product={p} />) : <div className="text-sm">No featured offers</div>}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Latest Uploads</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {latest.map(p=> <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Ads</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ads.map(a=> (
            <Link to="#" key={a.id} className="block bg-white rounded overflow-hidden shadow-sm">
              <img src={a.image} alt={a.title} className="w-full h-44 object-cover" />
              <div className="p-3">
                <div className="font-semibold">{a.title}</div>
                <div className="text-sm text-gray-600">{a.description}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Search Results</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {results.map(p=> <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  )
}
