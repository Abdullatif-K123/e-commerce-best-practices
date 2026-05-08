import React from 'react'
import ProductCard from './ProductCard'

// Define TypeScript interface for product
interface Product {
  id: number
  title: string
  price: number
  image: string
}

// Define props interface for ProductList
interface ProductListProps {
  setCartCount: (quantity: number) => void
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

// ProductList component - demonstrates prop drilling
// This component receives setCartCount prop but doesn't use it directly
// It only passes it down to ProductCard components - this is prop drilling!
// Notice how this component has to accept a prop it doesn't need just to pass it down
const ProductList: React.FC<ProductListProps> = ({ setCartCount }) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginBottom: '32px' }}>
      {sampleProducts.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          // PROP DRILLING: Passing setCartCount down to ProductCard
          setCartCount={setCartCount}
        />
      ))}
    </div>
  )
}

export default ProductList
