import React from 'react'
import Header from './Header'
import Pages from './Pages'

// Define props interface for Layout
interface LayoutProps {
  cartCount: number
  setCartCount: (quantity: number) => void
}

// Layout component - demonstrates prop drilling
// This component receives cartCount and setCartCount props but doesn't use them directly
// It only passes them down to child components - this is prop drilling!
const Layout: React.FC<LayoutProps> = ({ cartCount, setCartCount }) => {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f9fafb, #f3f4f6)' }}>
      {/* PROP DRILLING: Passing cartCount down to Header */}
      <Header cartCount={cartCount} />
      
      {/* PROP DRILLING: Passing setCartCount down to Pages */}
      <Pages setCartCount={setCartCount} />
    </div>
  )
}

export default Layout
