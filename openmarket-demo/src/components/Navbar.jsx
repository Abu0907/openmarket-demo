import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaBars, FaTimes, FaUserCircle } from 'react-icons/fa'
import { getCurrentUser } from '../utils/storage'
import { logout } from '../utils/auth'

export default function Navbar(){
  const [open, setOpen] = useState(false)
  const user = getCurrentUser()
  const navigate = useNavigate()

  function handleLogout(){
    logout()
    navigate('/login')
    window.location.reload()
  }

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 text-transparent bg-clip-text">OpenMarket</Link>
          <nav className="hidden md:flex gap-4">
            <Link to="/" className="text-sm">Home</Link>
            <Link to="/products" className="text-sm">Products</Link>
            <Link to="/offers" className="text-sm">Offers</Link>
            <Link to="/upload" className="text-sm">Upload Product</Link>
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <Link to="/profile" className="flex items-center gap-2">
                <FaUserCircle className="text-2xl" />
                <span className="hidden sm:inline">{user.name}</span>
              </Link>
              {user.role === 'admin' && <Link to="/admin" className="text-sm px-3 py-1 bg-yellow-100 rounded">Dashboard</Link>}
              <button onClick={handleLogout} className="text-sm text-red-600">Logout</button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-sm px-3 py-1 bg-blue-600 text-white rounded">Login</Link>
              <Link to="/register" className="text-sm">Register</Link>
            </div>
          )}
        </div>

        <button className="md:hidden" onClick={()=>setOpen(!open)} aria-label="menu">
          {open ? <FaTimes/> : <FaBars/>}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col p-4 gap-2">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/offers">Offers</Link>
            <Link to="/upload">Upload Product</Link>
            {user ? (
              <>
                <Link to="/profile">Profile</Link>
                {user.role === 'admin' && <Link to="/admin">Dashboard</Link>}
                <button onClick={handleLogout} className="text-left text-red-600">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
