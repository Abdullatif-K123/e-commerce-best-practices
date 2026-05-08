import React from 'react'
import ProductCard from './ProductCard'

// Define TypeScript interface for product
interface Product {
  id: number
  title: string
  price: number
  image: string
}

// ProductList component - demonstrates Context API solution
// This component NO LONGER receives props for cart functionality
// Context API eliminates the need for prop drilling through this component
// Previously this component was a "middleman" passing setCartCount prop it didn't use
const ProductList: React.FC = () => {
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

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginBottom: '32px' }}>
      {sampleProducts.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          // ProductCard now gets setCartCount directly from Context, no props needed
          // Previously: setCartCount={setCartCount}
        />
      ))}
    </div>
  )
}

export default ProductList
