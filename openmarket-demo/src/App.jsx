import React, { useEffect, useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Upload from './pages/Upload'
import Offers from './pages/Offers'
import AdminDashboard from './pages/AdminDashboard'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Register from './pages/Register'
import ProductPage from './pages/ProductPage'
import NotFound from './pages/NotFound'
import { ensureInitialData } from './data/sampleData'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'

export default function App(){
  const navigate = useNavigate()

  useEffect(()=>{
    ensureInitialData()
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/products" element={<Products/>} />
            <Route path="/products/:id" element={<ProductPage/>} />
            <Route path="/offers" element={<Offers/>} />
            <Route path="/upload" element={<ProtectedRoute><Upload/></ProtectedRoute>} />
            <Route path="/admin" element={<AdminRoute><AdminDashboard/></AdminRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/register" element={<Register/>} />
            <Route path="*" element={<NotFound/>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
