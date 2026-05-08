import React from 'react'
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
// Demonstrates local state management with ProductCard components
const App: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f9fafb, #f3f4f6)', padding: '20px' }}>
      {/* Navbar with static cart count */}
      <Navbar />
      
      {/* Main content area */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', paddingLeft: '16px', paddingRight: '16px', paddingTop: '24px' }}>
        {/* Page title */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '4px' }}>
            Welcome to React Store
          </h1>
          <p style={{ fontSize: '14px', color: '#4b5563' }}>
            Demonstrating local state management with React hooks
          </p>
        </div>

        {/* Product grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginBottom: '32px' }}>
          {sampleProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
            />
          ))}
        </div>

        {/* Teaching notes section */}
       
      </main>
    </div>
  )
}

export default App
