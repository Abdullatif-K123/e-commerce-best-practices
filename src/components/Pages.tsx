import React from 'react'
import CategoryFilter from './CategoryFilter'

// Pages component - demonstrates Context API solution
// This component NO LONGER receives props for cart functionality
// Context API eliminates the need for prop drilling through this component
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
          Demonstrating "React Context API" solution to prop drilling
        </p>
      </div>

      {/* CategoryFilter now gets setCartCount directly from Context, no props needed */}
      {/* Previously: <CategoryFilter setCartCount={setCartCount} /> */}
      <CategoryFilter />

      {/* Teaching notes section */}
      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(8px)', border: '1px solid #dbeafe', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', marginTop: '32px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#1e40af', marginBottom: '8px' }}>
          Teaching Notes: React Context API Solution
        </h2>
        <ul style={{ listStyle: 'disc', paddingLeft: '20px', color: '#1d4ed8', fontSize: '14px' }}>
          <li style={{ marginBottom: '6px' }}>✅ SOLVED: Cart state now lives in CartContext, accessible by any component</li>
          <li style={{ marginBottom: '6px' }}>✅ SOLVED: No more prop drilling through Layout → Header → Navbar</li>
          <li style={{ marginBottom: '6px' }}>✅ SOLVED: setCartCount accessible directly by ProductCard, no 4-layer chain!</li>
          <li style={{ marginBottom: '6px' }}>✅ SOLVED: Components have cleaner interfaces - no unnecessary props</li>
          <li style={{ marginBottom: '6px' }}>✅ SOLVED: Much better scalability and maintainability</li>
          <li style={{ marginBottom: '6px' }}>📚 Context API Benefits: Direct state access, cleaner code, easier refactoring</li>
          <li style={{ marginBottom: '6px' }}>📚 When to use Context: Global state, themes, user data, cart state</li>
          <li style={{ marginBottom: '6px' }}>📚 When NOT to use Context: Component-specific local state, high-frequency updates</li>
        </ul>
      </div>
    </main>
  )
}

export default Pages
