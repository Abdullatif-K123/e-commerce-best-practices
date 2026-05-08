import React from 'react'
import { useCart } from '../contexts/CartContext'

interface Product {
  id: number
  title: string
  price: number
  image: string
}

interface ProductCardProps {
  product: Product
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { setCartCount, quantities, setQuantity } = useCart()
  const quantity = quantities[product.id] || 0

  const increaseQuantity = () => {
    const newQuantity = quantity + 1
    setQuantity(product.id, newQuantity)
    setCartCount(1)
  }

  const decreaseQuantity = () => {
    if (quantity > 0) {
      const newQuantity = quantity - 1
      setQuantity(product.id, newQuantity)
      setCartCount(-1)
    }
  }

 

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', overflow: 'hidden', border: '1px solid #f3f4f6', transition: 'all 0.2s' }}>
      <div style={{ width: '100%', height: '160px', backgroundColor: '#f9fafb', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <img 
          src={product.image} 
          alt={product.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
      </div>

      <div style={{ padding: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '4px' }}>
          {product.title}
        </h3>
        <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#2563eb', marginBottom: '12px' }}>
          ${product.price}
        </p>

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
 
      </div>
    </div>
  )
}

export default ProductCard
