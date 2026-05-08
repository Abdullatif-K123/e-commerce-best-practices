import React from 'react'
import ProductList from './ProductList'

// CategoryFilter component - demonstrates Context API solution
// This component NO LONGER receives props for cart functionality
// Context API eliminates the need for prop drilling through this component
// Previously this component was a "middleman" passing setCartCount prop it didn't use
const CategoryFilter: React.FC = () => {
  // This component could have category filtering logic, but for demo purposes
  // it only demonstrates how Context API eliminates prop drilling
  
  return (
    <div style={{ marginBottom: '24px' }}>
      {/* Category Filter UI (placeholder) */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', justifyContent: 'center' }}>
        <button style={{ padding: '8px 16px', border: '1px solid #e5e7eb', borderRadius: '6px', backgroundColor: '#f9fafb', cursor: 'pointer' }}>
          All
        </button>
        <button style={{ padding: '8px 16px', border: '1px solid #e5e7eb', borderRadius: '6px', backgroundColor: 'white', cursor: 'pointer' }}>
          Shoes
        </button>
        <button style={{ padding: '8px 16px', border: '1px solid #e5e7eb', borderRadius: '6px', backgroundColor: 'white', cursor: 'pointer' }}>
          Clothing
        </button>
        <button style={{ padding: '8px 16px', border: '1px solid #e5e7eb', borderRadius: '6px', backgroundColor: 'white', cursor: 'pointer' }}>
          Electronics
        </button>
      </div>
      
      {/* ProductList now gets setCartCount directly from Context, no props needed */}
      {/* Previously: <ProductList setCartCount={setCartCount} /> */}
      <ProductList />
    </div>
  )
}

export default CategoryFilter
