import React, { useEffect, useState } from 'react'
import { getUsers, saveUsers, getProducts, saveProducts, getAds, saveAds } from '../data/sampleData'
import { getCurrentUser } from '../utils/storage'

export default function AdminDashboard(){
  const [users, setUsers] = useState([])
  const [products, setProducts] = useState([])
  const [ads, setAdsState] = useState([])
  const [adForm, setAdForm] = useState({title:'', image:'', description:''})
  const current = getCurrentUser()

  useEffect(()=>{
    setUsers(getUsers())
    setProducts(getProducts())
    setAdsState(getAds())
  }, [])

  function deleteUser(id){
    const updated = users.filter(u=>u.id!==id)
    saveUsers(updated)
    setUsers(updated)
  }

  function deleteProduct(id){
    const updated = products.filter(p=>p.id!==id)
    saveProducts(updated)
    setProducts(updated)
  }

  function toggleOffer(id){
    const updated = products.map(p=> p.id===id? {...p, isOffer: !p.isOffer} : p)
    saveProducts(updated)
    setProducts(updated)
  }

  function handleAdSubmit(e){
    e.preventDefault()
    const a = { id: Math.random().toString(36).slice(2,9), ...adForm }
    const updated = [a, ...ads]
    saveAds(updated)
    setAdsState(updated)
    setAdForm({title:'', image:'', description:''})
  }

  if(!current || current.role!=='admin') return <div>Access denied</div>

  return (
    <div className="space-y-6">
      <section className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Users</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-3">
          {users.map(u=> (
            <div key={u.id} className="p-3 border rounded flex items-center justify-between">
              <div>
                <div className="font-medium">{u.name}</div>
                <div className="text-sm text-gray-600">{u.email} {u.role==='admin' && <span className="text-xs bg-yellow-100 px-1 rounded">admin</span>}</div>
              </div>
              {u.role!=='admin' && <button onClick={()=>deleteUser(u.id)} className="text-sm text-red-600">Delete</button>}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Products</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
          {products.map(p=> (
            <div key={p.id} className="p-3 border rounded">
              <div className="font-medium">{p.title}</div>
              <div className="text-sm text-gray-600">{p.sellerName} — ${p.price}</div>
              <div className="mt-2 flex gap-2">
                <button onClick={()=>toggleOffer(p.id)} className="text-sm px-2 py-1 bg-green-100 rounded">{p.isOffer? 'Remove Offer' : 'Make Offer'}</button>
                <button onClick={()=>deleteProduct(p.id)} className="text-sm px-2 py-1 bg-red-100 rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Add Advertisement</h3>
        <form onSubmit={handleAdSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3">
          <input value={adForm.title} onChange={e=>setAdForm({...adForm, title: e.target.value})} placeholder="Title" className="p-2 border rounded" required />
          <input value={adForm.image} onChange={e=>setAdForm({...adForm, image: e.target.value})} placeholder="Image URL" className="p-2 border rounded" required />
          <input value={adForm.description} onChange={e=>setAdForm({...adForm, description: e.target.value})} placeholder="Short description" className="p-2 border rounded" required />
          <div className="sm:col-span-3 flex justify-end">
            <button className="px-4 py-2 bg-blue-600 text-white rounded">Add Ad</button>
          </div>
        </form>
      </section>
    </div>
  )
}
