import React from 'react'
import ProductList from './ProductList'

// Define props interface for CategoryFilter
interface CategoryFilterProps {
  setCartCount: (quantity: number) => void
}

// CategoryFilter component - demonstrates prop drilling (4th layer)
// This component receives setCartCount prop but doesn't use it directly
// It only passes it down to ProductList - this is prop drilling!
// This is the 4th layer in the prop drilling chain: App → Layout → Pages → CategoryFilter → ProductList → ProductCard
const CategoryFilter: React.FC<CategoryFilterProps> = ({ setCartCount }) => {
  // This component could have category filtering logic, but for demo purposes
  // it only demonstrates prop drilling by passing props down
  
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
      
      {/* PROP DRILLING: Passing setCartCount down to ProductList */}
      <ProductList setCartCount={setCartCount} />
    </div>
  )
}

export default CategoryFilter
