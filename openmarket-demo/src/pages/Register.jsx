import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { register } from '../utils/auth'

export default function Register(){
  const [form, setForm] = useState({name:'', email:'', password:''})
  const [err, setErr] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    try{
      register(form)
      navigate('/')
      window.location.reload()
    }catch(err){
      setErr(err.message)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      {err && <div className="text-red-600 mb-2">{err}</div>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input value={form.name} onChange={e=>setForm({...form, name: e.target.value})} placeholder="Name" className="w-full p-2 border rounded" required />
        <input value={form.email} onChange={e=>setForm({...form, email: e.target.value})} placeholder="Email" className="w-full p-2 border rounded" required />
        <input type="password" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} placeholder="Password" className="w-full p-2 border rounded" required />
        <div className="flex justify-end">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Register</button>
        </div>
      </form>
    </div>
  )
}
