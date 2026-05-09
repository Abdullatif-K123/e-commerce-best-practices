import React from 'react'
import CategoryFilter from './CategoryFilter'

// Pages component - demonstrates Zustand solution
// This component NO LONGER receives props for cart functionality
// Zustand eliminates Context API complexity and provider nesting
// Previously this component was a "middleman" passing setCartCount prop it didn't use
const Pages: React.FC = () => {
  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', paddingLeft: '16px', paddingRight: '16px', paddingTop: '24px' }}>
      {/* Page title */}
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '4px' }}>
          Welcome to React Store
        </h1>
        <p style={{ fontSize: '14px', color: '#4b5563' }}>
          Demonstrating "Zustand" solution to state management
        </p>
      </div>

      {/* CategoryFilter now gets cart state directly from Zustand, no props needed */}
      {/* Previously: <CategoryFilter setCartCount={setCartCount} /> */}
      <CategoryFilter />

      {/* Teaching notes section */}
 
    </main>
  )
}

export default Pages
