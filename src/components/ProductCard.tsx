import React, { useState } from 'react'

// Define TypeScript interface for product
interface Product {
  id: number
  title: string
  price: number
  image: string
}

// Define props interface for ProductCard
interface ProductCardProps {
  product: Product
  setCartCount: () => void
}

// ProductCard component - manages its own local quantity state
// Each card independently manages its quantity using useState
// Also receives setCartCount function to update shared state in parent
const ProductCard: React.FC<ProductCardProps> = ({ product, setCartCount }) => {
  // Local state for quantity - each ProductCard owns its own state
  const [quantity, setQuantity] = useState(1)

  // Increase quantity
  const increaseQuantity = () => {
    console.log('Increase quantity clicked, current:', quantity)
    setQuantity(prev => {
      console.log('Setting quantity from', prev, 'to', prev + 1)
      return prev + 1
    })
  }

  // Decrease quantity but never below 1
  const decreaseQuantity = () => {
    console.log('Decrease quantity clicked, current:', quantity)
    setQuantity(prev => {
      const newQty = prev > 1 ? prev - 1 : 1
      console.log('Setting quantity from', prev, 'to', newQty)
      return newQty
    })
  }

  // Handle add to cart - updates both local console and shared cart state
  const handleAddToCart = () => {
    console.log('=== BUTTON CLICKED ===')
    console.log(`Added ${quantity} x ${product.title} to cart`)
    console.log('setCartCount function:', setCartCount)
    console.log('typeof setCartCount:', typeof setCartCount)
    // Update shared cart state in parent component (lifting state up)
    setCartCount()
    console.log('Called setCartCount()')
    console.log('=== END CLICK ===')
  }

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', overflow: 'hidden', border: '1px solid #f3f4f6', transition: 'all 0.2s' }}>
      {/* Product Image */}
      <div style={{ width: '100%', height: '160px', backgroundColor: '#f9fafb', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <img 
          src={product.image} 
          alt={product.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
      </div>

      {/* Product Info */}
      <div style={{ padding: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '4px' }}>
          {product.title}
        </h3>
        <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#2563eb', marginBottom: '12px' }}>
          ${product.price}
        </p>

        {/* Quantity Selector */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '14px', color: '#6b7280' }}>Qty:</span>
          <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
            <button
              onClick={decreaseQuantity}
              style={{ paddingLeft: '12px', paddingRight: '12px', paddingTop: '6px', paddingBottom: '6px', color: '#6b7280', backgroundColor: 'transparent', border: 'none', borderRight: '1px solid #e5e7eb', fontSize: '14px', fontWeight: '500', cursor: 'pointer' }}
            >
              -
            </button>
            <span style={{ paddingLeft: '16px', paddingRight: '16px', paddingTop: '6px', paddingBottom: '6px', minWidth: '48px', textAlign: 'center', fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
              {quantity}
            </span>
            <button
              onClick={increaseQuantity}
              style={{ paddingLeft: '12px', paddingRight: '12px', paddingTop: '6px', paddingBottom: '6px', color: '#6b7280', backgroundColor: 'transparent', border: 'none', borderLeft: '1px solid #e5e7eb', fontSize: '14px', fontWeight: '500', cursor: 'pointer' }}
            >
              +
            </button>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          style={{ width: '100%', background: 'linear-gradient(to right, #2563eb, #1d4ed8)', color: 'white', paddingTop: '10px', paddingBottom: '10px', paddingLeft: '16px', paddingRight: '16px', borderRadius: '8px', fontSize: '14px', fontWeight: '500', border: 'none', cursor: 'pointer', boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)', transition: 'all 0.2s' }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = 'linear-gradient(to right, #1d4ed8, #1e40af)'
            e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)'
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'linear-gradient(to right, #2563eb, #1d4ed8)'
            e.currentTarget.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.1)'
          }}
        >
          Add To Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard
