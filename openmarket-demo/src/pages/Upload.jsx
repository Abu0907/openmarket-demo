import React, { useState } from 'react'
import { getProducts, saveProducts } from '../data/sampleData'
import { getCurrentUser } from '../utils/storage'

export default function Upload(){
  const user = getCurrentUser()
  const [form, setForm] = useState({image:'', title:'', price:'', category:'', description:'', contact: user?.email||''})
  const [msg, setMsg] = useState('')

  function handleChange(e){
    setForm({...form, [e.target.name]: e.target.value})
  }

  function handleSubmit(e){
    e.preventDefault()
    const products = getProducts()
    const p = { id: Math.random().toString(36).slice(2,9), ...form, price: Number(form.price), sellerName: user.name, createdAt: Date.now(), isOffer:false }
    products.unshift(p)
    saveProducts(products)
    setMsg('Product uploaded successfully')
    setForm({image:'', title:'', price:'', category:'', description:'', contact: user?.email||''})
    setTimeout(()=> setMsg(''), 3000)
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Upload Product</h2>
      {msg && <div className="mb-3 text-green-600">{msg}</div>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" className="w-full p-2 border rounded" required />
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="w-full p-2 border rounded" required />
        <input name="price" value={form.price} onChange={handleChange} placeholder="Price" type="number" className="w-full p-2 border rounded" required />
        <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className="w-full p-2 border rounded" required />
        <input name="contact" value={form.contact} onChange={handleChange} placeholder="Contact (email)" className="w-full p-2 border rounded" required />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="w-full p-2 border rounded" rows="4" required />
        <div className="flex justify-end">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Upload</button>
        </div>
      </form>
    </div>
  )
}
