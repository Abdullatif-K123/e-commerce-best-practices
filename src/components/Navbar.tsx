
import React from 'react'
import { useCart } from '../contexts/CartContext'

// Navbar component - displays store title and dynamic cart count
// Now uses Context API to get cartCount directly instead of receiving as prop
// Context API eliminates prop drilling from App → Layout → Header → Navbar
const Navbar: React.FC = () => {
  // Get cartCount directly from Context - no props needed!
  // Previously: const Navbar: React.FC<NavbarProps> = ({ cartCount }) => { ... }
  // Previously had to receive cartCount as prop from Header component
  const { cartCount } = useCart()

  return (
    <nav style={{ backgroundColor: 'white', boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)', borderBottom: '1px solid #f3f4f6', paddingLeft: '24px', paddingRight: '24px', paddingTop: '12px', paddingBottom: '12px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937' }}>
          React Store
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#f9fafb', paddingLeft: '16px', paddingRight: '16px', paddingTop: '8px', paddingBottom: '8px', borderRadius: '9999px', cursor: 'pointer' }}>
          <svg 
            style={{ width: '20px', height: '20px', marginRight: '8px', color: '#4b5563' }}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
            />
          </svg>
          <span style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
            Cart ({cartCount})
          </span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
