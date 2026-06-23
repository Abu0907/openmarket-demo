import React from 'react'

export default function Notification({message}){
  if(!message) return null
  return (
    <div className="fixed right-4 top-4 bg-green-600 text-white px-4 py-2 rounded shadow">{message}</div>
  )
}
