import React from 'react'
import CategoryFilter from './CategoryFilter'

// Define props interface for Pages
interface PagesProps {
  setCartCount: (quantity: number) => void
}

// Pages component - demonstrates prop drilling (3rd layer)
// This component receives setCartCount prop but doesn't use it directly
// It only passes it down to CategoryFilter - this is prop drilling!
// Notice how this component has to accept a prop it doesn't need just to pass it down
const Pages: React.FC<PagesProps> = ({ setCartCount }) => {
  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', paddingLeft: '16px', paddingRight: '16px', paddingTop: '24px' }}>
      {/* Page title */}
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '4px' }}>
          Welcome to React Store
        </h1>
        <p style={{ fontSize: '14px', color: '#4b5563' }}>
          Demonstrating "Prop Drilling" with React hooks
        </p>
      </div>

      {/* PROP DRILLING: Passing setCartCount down to CategoryFilter (4th layer) */}
      <CategoryFilter setCartCount={setCartCount} />

      {/* Teaching notes section */}
      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(8px)', border: '1px solid #dbeafe', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', marginTop: '32px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#1e40af', marginBottom: '8px' }}>
          Teaching Notes: Prop Drilling
        </h2>
        <ul style={{ listStyle: 'disc', paddingLeft: '20px', color: '#1d4ed8', fontSize: '14px' }}>
          <li style={{ marginBottom: '6px' }}>Cart state lives in App, but must pass through Layout → Header → Navbar</li>
          <li style={{ marginBottom: '6px' }}>setCartCount must pass through Layout → Pages → CategoryFilter → ProductList → ProductCard (4 layers!)</li>
          <li style={{ marginBottom: '6px' }}>Layout, Pages, CategoryFilter, and ProductList receive props they don't use - this is prop drilling!</li>
          <li style={{ marginBottom: '6px' }}>This becomes extremely difficult to maintain in larger applications</li>
          <li style={{ marginBottom: '6px' }}>Next: We'll solve this with Context API or state management</li>
        </ul>
      </div>
    </main>
  )
}

export default Pages
