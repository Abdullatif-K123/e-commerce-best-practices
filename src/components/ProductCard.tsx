import React from 'react'
import { useCartStore } from '../stores/cartStore'
 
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
  const cartCount = useCartStore((state) => state.cartCount)
  const addToCart = useCartStore((state) => state.addToCart)
  
 
  const quantity = useCartStore((state) => state.quantities[product.id]) || 0

  const handleIncreaseQuantity = () => {
    useCartStore.getState().increaseQuantity(product.id)
  }

  const handleDecreaseQuantity = () => {
    if (quantity > 0) {
      useCartStore.getState().decreaseQuantity(product.id)
    }
  }

  const handleAddToCart = () => {
 
    addToCart(quantity)
    useCartStore.getState().setQuantity(product.id, 0)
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
              onClick={handleDecreaseQuantity}
              style={{ paddingLeft: '12px', paddingRight: '12px', paddingTop: '6px', paddingBottom: '6px', color: '#6b7280', backgroundColor: 'transparent', border: 'none', borderRight: '1px solid #e5e7eb', fontSize: '14px', fontWeight: '500', cursor: 'pointer' }}
            >
              -
            </button>
            <span style={{ paddingLeft: '16px', paddingRight: '16px', paddingTop: '6px', paddingBottom: '6px', minWidth: '48px', textAlign: 'center', fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
              {quantity}
            </span>
            <button
              onClick={handleIncreaseQuantity}
              style={{ paddingLeft: '12px', paddingRight: '12px', paddingTop: '6px', paddingBottom: '6px', color: '#6b7280', backgroundColor: 'transparent', border: 'none', borderLeft: '1px solid #e5e7eb', fontSize: '14px', fontWeight: '500', cursor: 'pointer' }}
            >
              +
            </button>
          </div>
        </div>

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
