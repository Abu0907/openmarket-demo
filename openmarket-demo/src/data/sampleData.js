// Use simple uid fallback for ids
const uid = ()=> Math.random().toString(36).slice(2,9)

export function ensureInitialData(){
  if(!localStorage.getItem('openmarket_users')){
    const users = [
      { id: 'admin', name: 'Admin', email: 'admin@openmarket.com', password: 'admin123', role: 'admin' },
      { id: 'user1', name: 'Alice', email: 'alice@example.com', password: 'password', role: 'user' },
    ]
    localStorage.setItem('openmarket_users', JSON.stringify(users))
  }

  if(!localStorage.getItem('openmarket_products')){
    const products = [
      {
        id: 'p1',
        title: 'Smartphone X Pro',
        category: 'phones',
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=9c0e7d4b1b7b5b0a',
        price: 799,
        size: '6.1 inch',
        description: 'Latest Smartphone X Pro with amazing camera and performance.',
        sellerName: 'Alice',
        contact: 'alice@example.com',
        createdAt: Date.now()-1000*60*60*24,
        isOffer: true
      },
      {
        id: 'p2',
        title: 'Gaming Laptop 16"',
        category: 'laptops',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=6c3a6c0a1b9e4f1a',
        price: 1299,
        size: '16 inch',
        description: 'High-end gaming laptop for pro gamers.',
        sellerName: 'Bob',
        contact: 'bob@example.com',
        createdAt: Date.now()-1000*60*60*6,
        isOffer: false
      },
      {
        id: 'p3',
        title: 'Smart Watch Series 5',
        category: 'watches',
        image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=8f9a1a5e0d2b2c5a',
        price: 199,
        size: '45mm',
        description: 'Track your fitness and notifications on the go.',
        sellerName: 'Carol',
        contact: 'carol@example.com',
        createdAt: Date.now()-1000*60*30,
        isOffer: false
      }
    ]
    localStorage.setItem('openmarket_products', JSON.stringify(products))
  }

  if(!localStorage.getItem('openmarket_ads')){
    const ads = [
      { id: 'ad1', title: 'Summer Sale 50% Off', image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=2e1b7b9f0f1b2c6e', description: 'Don\'t miss out on our summer deals!' }
    ]
    localStorage.setItem('openmarket_ads', JSON.stringify(ads))
  }
}

export function getProducts(){
  return JSON.parse(localStorage.getItem('openmarket_products') || '[]')
}

export function saveProducts(products){
  localStorage.setItem('openmarket_products', JSON.stringify(products))
}

export function getUsers(){
  return JSON.parse(localStorage.getItem('openmarket_users') || '[]')
}

export function saveUsers(users){
  localStorage.setItem('openmarket_users', JSON.stringify(users))
}

export function getAds(){
  return JSON.parse(localStorage.getItem('openmarket_ads') || '[]')
}

export function saveAds(ads){
  localStorage.setItem('openmarket_ads', JSON.stringify(ads))
}
