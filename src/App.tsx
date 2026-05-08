import React, { useState } from 'react'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import './App.css'

// Define TypeScript interface for product
interface Product {
  id: number
  title: string
  price: number
  image: string
}

// Sample products data
const sampleProducts: Product[] = [
  {
    id: 1,
    title: 'Nike Shoes',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop'
  },
  {
    id: 2,
    title: 'White T-Shirt',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop'
  },
  {
    id: 3,
    title: 'Headphones',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop'
  }
]

// App component - main application component
// Demonstrates "Lifting State Up" pattern with shared cart state
const App: React.FC = () => {
  // SHARED STATE: Cart count lives in the closest common parent (App)
  // This state is needed by both Navbar and ProductCard components
  const [cartCount, setCartCount] = useState(0)
  
  console.log('App: rendering with cartCount:', cartCount)

  // Function to update cart count - passed down to ProductCard components
  // This demonstrates child-to-parent communication via props
  const handleAddToCart = () => {
    console.log('App: handleAddToCart called, current cartCount:', cartCount)
    setCartCount(prev => {
      console.log('App: updating cart count from', prev, 'to', prev + 1)
      return prev + 1
    })
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f9fafb, #f3f4f6)', padding: '20px' }}>
      {/* Navbar now receives dynamic cart count as prop */}
      <Navbar cartCount={cartCount} />
      
      {/* Main content area */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', paddingLeft: '16px', paddingRight: '16px', paddingTop: '24px' }}>
        {/* Page title */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '4px' }}>
            Welcome to React Store
          </h1>
          <p style={{ fontSize: '14px', color: '#4b5563' }}>
            Demonstrating "Lifting State Up" with React hooks
          </p>
        </div>

        {/* Product grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginBottom: '32px' }}>
          {sampleProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              // Pass the function to update shared cart state
              setCartCount={handleAddToCart}
            />
          ))}
        </div>

        {/* Teaching notes section */}
        <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(8px)', border: '1px solid #dbeafe', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#1e40af', marginBottom: '8px' }}>
            Teaching Notes: Lifting State Up
          </h2>
          <ul style={{ listStyle: 'disc', paddingLeft: '20px', color: '#1d4ed8', fontSize: '14px' }}>
            <li style={{ marginBottom: '6px' }}>Cart state is lifted from ProductCard to App (closest common parent)</li>
            <li style={{ marginBottom: '6px' }}>App owns the shared state and passes it down via props</li>
            <li style={{ marginBottom: '6px' }}>Navbar receives cartCount prop to display dynamic count</li>
            <li style={{ marginBottom: '6px' }}>ProductCard receives setCartCount function to update shared state</li>
            <li style={{ marginBottom: '6px' }}>State lives where it is needed - principle of lifting state up</li>
          </ul>
        </div>
      </main>
    </div>
  )
}

export default App
